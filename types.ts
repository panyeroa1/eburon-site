export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  sources?: GroundingChunk[];
}

export interface WebSource {
    uri: string;
    title: string;
}

export interface MapSource {
    uri: string;
    title: string;
}

export interface GroundingChunk {
    web?: WebSource;
    maps?: MapSource;
}
