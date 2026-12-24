export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  messages: Message[];
}

export const CHAT_OPEN_EVENT = 'chat:preguntar';

/** Abre el asistente y le manda una pregunta. */
export function abrirChat(pregunta: string) {
  window.dispatchEvent(new CustomEvent<string>(CHAT_OPEN_EVENT, { detail: pregunta }));
}
