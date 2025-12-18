
export interface RaceEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  difficulty: 'Amateur' | 'Pro' | 'Legendary';
  image: string;
  description: string;
  price: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
