import { GoogleGenAI, Chat, Modality, LiveSession, LiveServerMessage, CloseEvent, ErrorEvent, GenerateContentResponse, Operation, VideosOperationResponse, GenerateVideosResponse } from '@google/genai';

// --- INITIALIZATION ---
let ai: GoogleGenAI;
const getAI = () => {
  if (!ai) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};
const getFreshAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });


// --- HELPER FUNCTIONS ---
export const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64data = reader.result as string;
      resolve(base64data.split(',')[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

const decode = (base64: string) => {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
};

const decodeAudioData = async (
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> => {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
};


// --- API FUNCTIONS ---

// 1. Chat Bot
export const createChat = (): Chat => {
  return getAI().chats.create({ model: 'gemini-2.5-flash' });
};

// 2. Image Understanding
export const analyzeImage = async (prompt: string, imageBase64: string, mimeType: string): Promise<GenerateContentResponse> => {
  const imagePart = { inlineData: { data: imageBase64, mimeType } };
  const textPart = { text: prompt };
  return getAI().models.generateContent({
    model: 'gemini-2.5-flash',
    contents: { parts: [textPart, imagePart] },
  });
};

// 3. Image Generation
export const generateImage = async (prompt: string, aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9"): Promise<string> => {
  const response = await getAI().models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt,
    config: {
      numberOfImages: 1,
      outputMimeType: 'image/jpeg',
      aspectRatio: aspectRatio,
    },
  });
  const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
  return `data:image/jpeg;base64,${base64ImageBytes}`;
};

// 4. Low-latency responses
export const getLowLatencyResponse = (prompt: string): Promise<GenerateContentResponse> => {
    return getAI().models.generateContent({
        model: 'gemini-2.5-flash-lite',
        contents: prompt
    });
};

// 5. Grounding
export const searchWithGrounding = (prompt: string, useMaps: boolean = false): Promise<GenerateContentResponse> => {
    const tools: any[] = useMaps ? [{googleMaps: {}}] : [{googleSearch: {}}];
    return getAI().models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { tools }
    });
};

// 6. Thinking Mode
export const complexQueryWithThinking = (prompt: string): Promise<GenerateContentResponse> => {
    return getAI().models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            thinkingConfig: { thinkingBudget: 32768 }
        }
    });
};

// 7. TTS
export const textToSpeech = async (text: string): Promise<AudioBuffer> => {
    const response = await getAI().models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text }] }],
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
        },
    });
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("No audio data received");
    
    const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    return await decodeAudioData(decode(base64Audio), outputAudioContext, 24000, 1);
};

// 8. Audio Transcription
export const transcribeAudio = async (audioBase64: string, mimeType: string): Promise<GenerateContentResponse> => {
    const audioPart = { inlineData: { data: audioBase64, mimeType } };
    const textPart = { text: "Transcribe the following audio:" };
    return getAI().models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [textPart, audioPart] }
    });
};

// 9. Image Editing
export const editImage = async (prompt: string, imageBase64: string, mimeType: string): Promise<string> => {
    const imagePart = { inlineData: { data: imageBase64, mimeType } };
    const textPart = { text: prompt };
    const response = await getAI().models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [imagePart, textPart] },
        config: { responseModalities: [Modality.IMAGE] }
    });
    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error("No edited image was generated.");
};

// 10. Video Generation
export const generateVideo = async (
    prompt: string, 
    imageBase64: string | null,
    mimeType: string | null,
    aspectRatio: "16:9" | "9:16"
): Promise<Operation<GenerateVideosResponse>> => {
    const freshAI = getFreshAI(); // Use fresh instance for latest key
    const imagePayload = imageBase64 && mimeType ? { image: { imageBytes: imageBase64, mimeType } } : {};
    
    return freshAI.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt,
        ...imagePayload,
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio
        }
    });
};

export const pollVideoOperation = async (operation: Operation<GenerateVideosResponse>): Promise<Operation<GenerateVideosResponse>> => {
    const freshAI = getFreshAI();
    return freshAI.operations.getVideosOperation({ operation });
};

// 11. Live Audio Conversation
export const startLiveConversation = (callbacks: {
    onopen: () => void;
    onmessage: (message: LiveServerMessage) => Promise<void>;
    onerror: (e: ErrorEvent) => void;
    onclose: (e: CloseEvent) => void;
}): Promise<LiveSession> => {
    return getAI().live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks,
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
            inputAudioTranscription: {},
            outputAudioTranscription: {}
        },
    });
};
