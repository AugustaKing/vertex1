export enum Sender {
  User = 'user',
  Bot = 'bot'
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
}

export interface ServiceResponse {
  success: boolean;
  data?: string;
  error?: string;
}