import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Chat, LiveSession, LiveServerMessage, Operation, GenerateVideosResponse } from '@google/genai';
import * as geminiService from '../services/geminiService';
import { ChatMessage, GroundingChunk } from '../types';

type Feature = 
  | 'Chat' | 'Image Generation' | 'Image Editing' | 'Image Analysis' 
  | 'Video Generation' | 'Live Conversation' | 'Audio Transcription' 
  | 'Text-to-Speech' | 'Grounded Search' | 'Complex Query';

const features: Feature[] = [
  'Chat', 'Live Conversation', 'Grounded Search', 'Complex Query', 'Image Generation', 'Image Editing', 'Image Analysis', 
  'Video Generation', 'Audio Transcription', 'Text-to-Speech'
];

// --- Sub-Components for each feature ---

const ChatBot: React.FC = () => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChat(geminiService.createChat());
    setMessages([{ role: 'model', content: "Hello! How can I help you today?" }]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !chat) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setInput('');

    try {
      const response = await chat.sendMessage({ message: input });
      const modelMessage: ChatMessage = { role: 'model', content: response.text };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: ChatMessage = { role: 'model', content: "Sorry, I encountered an error." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-lg p-3 rounded-lg ${msg.role === 'user' ? 'bg-eburon-cyan text-eburon-black' : 'bg-eburon-gray-medium'}`}>
              {msg.content}
            </div>
          </div>
        ))}
         {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-lg p-3 rounded-lg bg-eburon-gray-medium">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{animationDelay: '0s'}}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  </div>
              </div>
            </div>
          )}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSubmit} className="p-4">
        <div className="flex">
          <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Ask anything..." className="w-full bg-eburon-black border border-eburon-gray-medium rounded-l-lg p-3 focus:outline-none focus:ring-2 focus:ring-eburon-cyan" />
          <button type="submit" disabled={isLoading} className="bg-eburon-cyan text-eburon-black font-bold py-3 px-6 rounded-r-lg hover:bg-eburon-cyan-dark transition-colors disabled:opacity-50">Send</button>
        </div>
      </form>
    </div>
  );
};

const ImageGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState('A photorealistic image of a majestic lion in the savanna at sunset');
    const [aspectRatio, setAspectRatio] = useState<"1:1" | "16:9" | "9:16">("16:9");
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setError('');
        setImageUrl(null);
        try {
            const url = await geminiService.generateImage(prompt, aspectRatio);
            setImageUrl(url);
        } catch (e) {
            console.error(e);
            setError('Failed to generate image. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-4 flex flex-col items-center gap-4 h-full">
            <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Enter a prompt to generate an image..." className="w-full h-24 bg-eburon-black border border-eburon-gray-medium rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-eburon-cyan"></textarea>
            <div className="flex items-center gap-4 w-full">
                <select value={aspectRatio} onChange={e => setAspectRatio(e.target.value as any)} className="bg-eburon-black border border-eburon-gray-medium rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-eburon-cyan">
                    <option value="1:1">1:1 (Square)</option>
                    <option value="16:9">16:9 (Landscape)</option>
                    <option value="9:16">9:16 (Portrait)</option>
                </select>
                <button onClick={handleSubmit} disabled={isLoading} className="bg-eburon-cyan text-eburon-black font-bold py-3 px-6 rounded-lg hover:bg-eburon-cyan-dark transition-colors disabled:opacity-50 flex-grow">{isLoading ? 'Generating...' : 'Generate Image'}</button>
            </div>
            <div className="flex-grow w-full flex items-center justify-center bg-eburon-black rounded-lg mt-4">
                {isLoading && <div className="w-16 h-16 border-4 border-eburon-gray-medium border-t-eburon-cyan rounded-full animate-spin"></div>}
                {error && <p className="text-red-500">{error}</p>}
                {imageUrl && <img src={imageUrl} alt="Generated" className="max-h-full max-w-full object-contain rounded-lg" />}
            </div>
        </div>
    );
};

const FileInput: React.FC<{ onFileSelect: (file: File) => void; accept: string; label?: string }> = ({ onFileSelect, accept, label }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [fileName, setFileName] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            onFileSelect(file);
            setFileName(file.name);
        }
    };
    return (
        <div className="w-full">
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept={accept} />
            <button onClick={() => fileInputRef.current?.click()} className="w-full text-left bg-eburon-black border border-eburon-gray-medium rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-eburon-cyan truncate">
                {fileName || label || 'Click to select a file'}
            </button>
        </div>
    );
};

const ImageEditingOrAnalysis: React.FC<{ mode: 'Edit' | 'Analyze' }> = ({ mode }) => {
    const [prompt, setPrompt] = useState(mode === 'Edit' ? 'Add a retro, vintage filter to the image' : 'What is in this image?');
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);

    const handleFileSelect = (selectedFile: File) => {
        setFile(selectedFile);
        setOriginalImageUrl(URL.createObjectURL(selectedFile));
    };

    const handleSubmit = async () => {
        if (!prompt.trim() || !file) return;
        setIsLoading(true);
        setError('');
        setResult(null);
        try {
            const imageBase64 = await geminiService.blobToBase64(file);
            if (mode === 'Edit') {
                const editedImageUrl = await geminiService.editImage(prompt, imageBase64, file.type);
                setResult(editedImageUrl);
            } else {
                const response = await geminiService.analyzeImage(prompt, imageBase64, file.type);
                setResult(response.text);
            }
        } catch (e) {
            console.error(e);
            setError(`Failed to ${mode.toLowerCase()} image. Please try again.`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-4 flex flex-col gap-4 h-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FileInput onFileSelect={handleFileSelect} accept="image/*" />
                <input type="text" value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Enter a prompt..." className="w-full bg-eburon-black border border-eburon-gray-medium rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-eburon-cyan" />
            </div>
            <button onClick={handleSubmit} disabled={isLoading || !file} className="w-full bg-eburon-cyan text-eburon-black font-bold py-3 px-6 rounded-lg hover:bg-eburon-cyan-dark transition-colors disabled:opacity-50">{isLoading ? 'Processing...' : `${mode} Image`}</button>
            
            <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4 bg-eburon-black rounded-lg p-4 mt-4">
                 <div className="flex flex-col items-center justify-center">
                    <h3 className="text-lg font-semibold mb-2">Original</h3>
                    {originalImageUrl && <img src={originalImageUrl} alt="Original" className="max-h-full max-w-full object-contain rounded-lg"/>}
                 </div>
                 <div className="flex flex-col items-center justify-center">
                    <h3 className="text-lg font-semibold mb-2">Result</h3>
                     {isLoading && <div className="w-16 h-16 border-4 border-eburon-gray-medium border-t-eburon-cyan rounded-full animate-spin"></div>}
                     {error && <p className="text-red-500">{error}</p>}
                     {result && (mode === 'Edit' ? 
                        <img src={result} alt="Edited" className="max-h-full max-w-full object-contain rounded-lg"/> :
                        <p className="text-left overflow-y-auto custom-scrollbar p-2">{result}</p>
                     )}
                 </div>
            </div>
        </div>
    );
};

const GroundedSearch: React.FC = () => {
    const [prompt, setPrompt] = useState('Who won the most recent F1 race and what were the results?');
    const [useMaps, setUseMaps] = useState(false);
    const [result, setResult] = useState<ChatMessage | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setResult(null);
        try {
            const response = await geminiService.searchWithGrounding(prompt, useMaps);
            const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
            setResult({ role: 'model', content: response.text, sources: sources as GroundingChunk[] });
        } catch (e) {
            console.error(e);
            setResult({ role: 'model', content: 'An error occurred during the search.' });
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="p-4 flex flex-col gap-4 h-full">
            <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Ask a question..." className="w-full h-24 bg-eburon-black border border-eburon-gray-medium rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-eburon-cyan"></textarea>
            <div className="flex items-center justify-between gap-4 w-full">
                <div className="flex items-center gap-2">
                    <input type="checkbox" id="maps-checkbox" checked={useMaps} onChange={() => setUseMaps(!useMaps)} className="form-checkbox h-5 w-5 text-eburon-cyan bg-eburon-black border-eburon-gray-medium rounded focus:ring-eburon-cyan"/>
                    <label htmlFor="maps-checkbox">Use Maps Grounding</label>
                </div>
                <button onClick={handleSubmit} disabled={isLoading} className="bg-eburon-cyan text-eburon-black font-bold py-3 px-6 rounded-lg hover:bg-eburon-cyan-dark transition-colors disabled:opacity-50">{isLoading ? 'Searching...' : 'Search'}</button>
            </div>
            <div className="flex-grow w-full bg-eburon-black rounded-lg mt-4 p-4 overflow-y-auto custom-scrollbar">
                {isLoading && <div className="w-16 h-16 border-4 border-eburon-gray-medium border-t-eburon-cyan rounded-full animate-spin mx-auto"></div>}
                {result && (
                    <div>
                        <p className="whitespace-pre-wrap">{result.content}</p>
                        {result.sources && result.sources.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-eburon-gray-medium">
                                <h4 className="font-bold mb-2">Sources:</h4>
                                <ul className="list-disc list-inside space-y-1">
                                    {result.sources.map((source, i) => (
                                        <li key={i}>
                                            <a href={source.web?.uri || source.maps?.uri} target="_blank" rel="noopener noreferrer" className="text-eburon-cyan hover:underline">
                                                {source.web?.title || source.maps?.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

const VideoGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState('A cinematic shot of a futuristic city with flying cars');
    const [file, setFile] = useState<File | null>(null);
    const [aspectRatio, setAspectRatio] = useState<"16:9" | "9:16">("16:9");
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState('');
    const [isKeySelected, setIsKeySelected] = useState(true); // Assume true initially

    const checkApiKey = useCallback(async () => {
        if ((window as any).aistudio && await (window as any).aistudio.hasSelectedApiKey()) {
            setIsKeySelected(true);
        } else {
            setIsKeySelected(false);
        }
    }, []);

    useEffect(() => {
        checkApiKey();
    }, [checkApiKey]);

    const handleSelectKey = async () => {
        await (window as any).aistudio.openSelectKey();
        setIsKeySelected(true); // Assume success after dialog
        await checkApiKey();
    };

    const handleSubmit = async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setStatus('Initializing video generation...');
        setVideoUrl(null);

        try {
            const imageBase64 = file ? await geminiService.blobToBase64(file) : null;
            let operation: Operation<GenerateVideosResponse> = await geminiService.generateVideo(prompt, imageBase64, file?.type || null, aspectRatio);
            
            setStatus('Generation in progress... this can take a few minutes.');
            
            while (!operation.done) {
                await new Promise(resolve => setTimeout(resolve, 10000));
                setStatus('Polling for video status...');
                operation = await geminiService.pollVideoOperation(operation);
            }

            const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
            if (downloadLink) {
                const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
                const blob = await response.blob();
                setVideoUrl(URL.createObjectURL(blob));
                setStatus('Video generated successfully!');
            } else {
                throw new Error('Video generation finished but no video URL was found.');
            }

        } catch (e: any) {
            console.error(e);
             if (e.message?.includes("Requested entity was not found.")) {
                setStatus('API Key not found or invalid. Please select your key.');
                setIsKeySelected(false);
            } else {
                setStatus(`Error: ${e.message || 'Failed to generate video.'}`);
            }
        } finally {
            setIsLoading(false);
        }
    };

    if (!isKeySelected) {
        return (
            <div className="p-4 flex flex-col items-center justify-center gap-4 h-full">
                <p>Video generation requires a personal API key from AI Studio.</p>
                <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-eburon-cyan hover:underline">Learn about billing</a>
                <button onClick={handleSelectKey} className="bg-eburon-cyan text-eburon-black font-bold py-3 px-6 rounded-lg">Select API Key</button>
            </div>
        );
    }
    
    return (
        <div className="p-4 flex flex-col gap-4 h-full">
            <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Describe the video to generate..." className="w-full h-24 bg-eburon-black border border-eburon-gray-medium rounded-lg p-3"></textarea>
            <div className="flex items-center gap-4 w-full">
                <FileInput onFileSelect={setFile} accept="image/*" label="Add starting image (optional)" />
                <select value={aspectRatio} onChange={e => setAspectRatio(e.target.value as any)} className="bg-eburon-black border border-eburon-gray-medium rounded-lg p-3">
                    <option value="16:9">16:9 (Landscape)</option>
                    <option value="9:16">9:16 (Portrait)</option>
                </select>
            </div>
             <button onClick={handleSubmit} disabled={isLoading} className="w-full bg-eburon-cyan text-eburon-black font-bold py-3 px-6 rounded-lg disabled:opacity-50">{isLoading ? 'Generating...' : 'Generate Video'}</button>
            <div className="flex-grow w-full flex flex-col items-center justify-center bg-eburon-black rounded-lg mt-4 p-4">
                {isLoading && (
                    <div className="text-center">
                         <div className="w-16 h-16 border-4 border-eburon-gray-medium border-t-eburon-cyan rounded-full animate-spin mx-auto mb-4"></div>
                         <p>{status}</p>
                    </div>
                )}
                {!isLoading && status && !videoUrl && <p>{status}</p>}
                {videoUrl && <video src={videoUrl} controls autoPlay loop className="max-h-full max-w-full rounded-lg" />}
            </div>
        </div>
    );
};

const LiveConversation: React.FC = () => {
    type Status = 'inactive' | 'connecting' | 'active' | 'error' | 'stopped';
    const [status, setStatus] = useState<Status>('inactive');
    const [history, setHistory] = useState<{user: string, model: string}[]>([]);
    const [currentUserTranscription, setCurrentUserTranscription] = useState('');
    const [currentModelTranscription, setCurrentModelTranscription] = useState('');
    const [error, setError] = useState('');

    const sessionRef = useRef<LiveSession | null>(null);
    const audioRef = useRef<{
        inputCtx: AudioContext | null;
        outputCtx: AudioContext | null;
        processor: ScriptProcessorNode | null;
        stream: MediaStream | null;
        sources: Set<AudioBufferSourceNode>;
        nextStartTime: number;
    }>({ inputCtx: null, outputCtx: null, processor: null, stream: null, sources: new Set(), nextStartTime: 0 });

    const stopConversation = useCallback(() => {
        audioRef.current.stream?.getTracks().forEach(track => track.stop());
        audioRef.current.processor?.disconnect();
        audioRef.current.inputCtx?.close();
        audioRef.current.outputCtx?.close();
        sessionRef.current?.close();
        
        // Clear refs
        audioRef.current = { inputCtx: null, outputCtx: null, processor: null, stream: null, sources: new Set(), nextStartTime: 0 };
        sessionRef.current = null;
        setStatus('stopped');
    }, []);

    const handleToggleConversation = async () => {
        if (status === 'active' || status === 'connecting') {
            stopConversation();
            return;
        }

        setStatus('connecting');
        setError('');

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            audioRef.current.stream = stream;
            audioRef.current.inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            audioRef.current.outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            
            const sessionPromise = geminiService.startLiveConversation({
                onopen: () => {
                    setStatus('active');
                    const source = audioRef.current.inputCtx!.createMediaStreamSource(stream);
                    const processor = audioRef.current.inputCtx!.createScriptProcessor(4096, 1, 1);
                    audioRef.current.processor = processor;

                    processor.onaudioprocess = (e) => {
                        const inputData = e.inputBuffer.getChannelData(0);
                        const l = inputData.length;
                        const int16 = new Int16Array(l);
                        for (let i = 0; i < l; i++) {
                            int16[i] = inputData[i] * 32768;
                        }
                        const base64 = btoa(String.fromCharCode.apply(null, new Uint8Array(int16.buffer) as any));
                        sessionPromise.then(session => session.sendRealtimeInput({ media: { data: base64, mimeType: 'audio/pcm;rate=16000' } }));
                    };
                    source.connect(processor);
                    processor.connect(audioRef.current.inputCtx!.destination);
                },
                onmessage: async (message: LiveServerMessage) => {
                    if (message.serverContent?.inputTranscription) {
                        setCurrentUserTranscription(prev => prev + message.serverContent.inputTranscription.text);
                    }
                    if (message.serverContent?.outputTranscription) {
                        setCurrentModelTranscription(prev => prev + message.serverContent.outputTranscription.text);
                    }
                    if (message.serverContent?.turnComplete) {
                        setHistory(prev => [...prev, { user: currentUserTranscription, model: currentModelTranscription }]);
                        setCurrentUserTranscription('');
                        setCurrentModelTranscription('');
                    }
                    // Handle audio playback
                },
                onerror: (e) => { setError(`An error occurred: ${e.type}`); stopConversation(); },
                onclose: () => { stopConversation(); },
            });
            sessionRef.current = await sessionPromise;

        } catch (err) {
            console.error(err);
            setError('Could not start microphone. Please grant permission.');
            setStatus('error');
        }
    };

    useEffect(() => {
        return () => { // Cleanup on component unmount
            if (status === 'active' || status === 'connecting') {
                stopConversation();
            }
        };
    }, [status, stopConversation]);

    return (
        <div className="p-4 flex flex-col items-center gap-4 h-full">
            <button onClick={handleToggleConversation} className={`w-full font-bold py-3 px-6 rounded-lg transition-colors ${status === 'active' ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-eburon-cyan hover:bg-eburon-cyan-dark text-eburon-black'}`}>
                {status === 'active' && 'Stop Conversation'}
                {status === 'connecting' && 'Connecting...'}
                {(status === 'inactive' || status === 'stopped' || status === 'error') && 'Start Conversation'}
            </button>
            <div className="flex-grow w-full bg-eburon-black rounded-lg p-4 overflow-y-auto custom-scrollbar">
                {history.map((turn, i) => (
                    <div key={i} className="mb-4">
                        <p><strong className="text-eburon-cyan">You:</strong> {turn.user}</p>
                        <p><strong className="text-white">AI:</strong> {turn.model}</p>
                    </div>
                ))}
                 {currentUserTranscription && <p><strong className="text-eburon-cyan">You:</strong> {currentUserTranscription}</p>}
                 {currentModelTranscription && <p><strong className="text-white">AI:</strong> {currentModelTranscription}</p>}
                 {error && <p className="text-red-500">{error}</p>}
            </div>
        </div>
    );
};


const AudioTranscription: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [transcription, setTranscription] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleFileSelect = (selectedFile: File) => {
        setFile(selectedFile);
    };

    const handleSubmit = async () => {
        if (!file) return;
        setIsLoading(true);
        setError('');
        setTranscription('');
        try {
            const audioBase64 = await geminiService.blobToBase64(file);
            const response = await geminiService.transcribeAudio(audioBase64, file.type);
            setTranscription(response.text);
        } catch (e) {
            console.error(e);
            setError('Failed to transcribe audio.');
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="p-4 flex flex-col gap-4 h-full">
            <FileInput onFileSelect={handleFileSelect} accept="audio/*" label="Select an audio file" />
            <button onClick={handleSubmit} disabled={isLoading || !file} className="w-full bg-eburon-cyan text-eburon-black font-bold py-3 px-6 rounded-lg disabled:opacity-50">{isLoading ? 'Transcribing...' : 'Transcribe Audio'}</button>
            <div className="flex-grow w-full bg-eburon-black rounded-lg mt-4 p-4 overflow-y-auto custom-scrollbar">
                {isLoading && <div className="w-16 h-16 border-4 border-eburon-gray-medium border-t-eburon-cyan rounded-full animate-spin mx-auto"></div>}
                {error && <p className="text-red-500">{error}</p>}
                {transcription && <p className="whitespace-pre-wrap">{transcription}</p>}
            </div>
        </div>
    );
};

const TextToSpeech: React.FC = () => {
    const [text, setText] = useState('Hello, this is a demonstration of our text-to-speech capabilities.');
    const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    
    const audioSource = useRef<AudioBufferSourceNode | null>(null);

    const handleGenerate = async () => {
        if (!text.trim()) return;
        setIsLoading(true);
        setError('');
        setAudioBuffer(null);
        try {
            const buffer = await geminiService.textToSpeech(text);
            setAudioBuffer(buffer);
            playAudio(buffer);
        } catch (e) {
            console.error(e);
            setError('Failed to generate speech.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const playAudio = (buffer: AudioBuffer) => {
        if (audioSource.current) {
            audioSource.current.stop();
        }
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const source = audioContext.createBufferSource();
        source.buffer = buffer;
        source.connect(audioContext.destination);
        source.start(0);
        audioSource.current = source;
    };

    return (
        <div className="p-4 flex flex-col gap-4 h-full">
            <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Enter text to synthesize..." className="w-full h-32 bg-eburon-black border border-eburon-gray-medium rounded-lg p-3"></textarea>
            <button onClick={handleGenerate} disabled={isLoading} className="w-full bg-eburon-cyan text-eburon-black font-bold py-3 px-6 rounded-lg disabled:opacity-50">{isLoading ? 'Generating...' : 'Generate & Play Speech'}</button>
             {audioBuffer && (
                <button onClick={() => playAudio(audioBuffer)} className="w-full bg-eburon-gray-medium text-white font-bold py-3 px-6 rounded-lg">
                    Replay
                </button>
            )}
            <div className="flex-grow w-full flex items-center justify-center bg-eburon-black rounded-lg mt-4 p-4">
                {isLoading && <div className="w-16 h-16 border-4 border-eburon-gray-medium border-t-eburon-cyan rounded-full animate-spin"></div>}
                {error && <p className="text-red-500">{error}</p>}
                {!isLoading && !error && <p className="text-eburon-gray-light">Generated audio will play automatically.</p>}
            </div>
        </div>
    );
};

const ComplexQuery: React.FC = () => {
    const [prompt, setPrompt] = useState('Explain the theory of relativity as if you were explaining it to a five-year-old, but make it a pirate story.');
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const handleSubmit = async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setResult('');
        try {
            const response = await geminiService.complexQueryWithThinking(prompt);
            setResult(response.text);
        } catch (e) {
            console.error(e);
            setResult('An error occurred. The query may be too complex or there was a network issue.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-4 flex flex-col gap-4 h-full">
            <p className="text-sm text-eburon-gray-light">This mode uses our most powerful model with an extended "thinking" budget to tackle complex reasoning tasks. Results may take longer to generate.</p>
            <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Enter a complex prompt..." className="w-full h-32 bg-eburon-black border border-eburon-gray-medium rounded-lg p-3"></textarea>
            <button onClick={handleSubmit} disabled={isLoading} className="w-full bg-eburon-cyan text-eburon-black font-bold py-3 px-6 rounded-lg disabled:opacity-50">{isLoading ? 'Thinking...' : 'Submit Complex Query'}</button>
            <div className="flex-grow w-full bg-eburon-black rounded-lg mt-4 p-4 overflow-y-auto custom-scrollbar">
                {isLoading && <div className="w-16 h-16 border-4 border-eburon-gray-medium border-t-eburon-cyan rounded-full animate-spin mx-auto"></div>}
                {result && <p className="whitespace-pre-wrap">{result}</p>}
            </div>
        </div>
    );
};

// --- Main Showcase Component ---

const GeminiShowcase: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<Feature>('Chat');

  const renderFeature = () => {
    switch (activeFeature) {
      case 'Chat': return <ChatBot />;
      case 'Image Generation': return <ImageGenerator />;
      case 'Image Editing': return <ImageEditingOrAnalysis mode="Edit" />;
      case 'Image Analysis': return <ImageEditingOrAnalysis mode="Analyze" />;
      case 'Grounded Search': return <GroundedSearch />;
      case 'Video Generation': return <VideoGenerator />;
      case 'Live Conversation': return <LiveConversation />;
      case 'Audio Transcription': return <AudioTranscription />;
      case 'Text-to-Speech': return <TextToSpeech />;
      case 'Complex Query': return <ComplexQuery />;
      default: return <div className="p-4 text-center">Coming Soon: {activeFeature}</div>;
    }
  };

  return (
    <section id="demo" className="py-20 md:py-24">
       <div className="text-center mb-16">
         <div className="inline-block bg-eburon-gray-dark border border-eburon-gray-medium rounded-full px-4 py-1.5 text-sm mb-6">
          INTERACTIVE DEMO
        </div>
        <h2 className="text-3xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight">
          Eburon AI In Action
        </h2>
        <p className="mt-6 text-lg md:text-xl text-eburon-gray-light max-w-3xl mx-auto">
          Experience the power of our multimodal AI firsthand. Select a feature below to begin.
        </p>
      </div>
      <div className="max-w-7xl mx-auto bg-eburon-gray-dark border border-eburon-gray-medium rounded-xl p-4 md:p-6">
        <div className="mb-4 overflow-x-auto custom-scrollbar">
          <div className="flex border-b border-eburon-gray-medium space-x-2">
            {features.map(feature => (
              <button
                key={feature}
                onClick={() => setActiveFeature(feature)}
                className={`py-2 px-4 font-semibold whitespace-nowrap ${activeFeature === feature ? 'bg-eburon-black text-eburon-cyan border-b-2 border-eburon-cyan' : 'text-eburon-gray-light hover:text-white'}`}
              >
                {feature}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-eburon-black rounded-lg h-[70vh] min-h-[600px] overflow-hidden">
          {renderFeature()}
        </div>
      </div>
    </section>
  );
};

export default GeminiShowcase;