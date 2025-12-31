
export enum AppTab {
  HOME = 'home',
  CHAT = 'chat',
  BOOKING = 'booking',
  RESOURCES = 'resources',
  PROFILE = 'profile'
}

export enum MembershipType {
  GRATIS = 'gratis',
  PRO = 'pro'
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  bio: string;
  membership: MembershipType;
}

export interface Psychologist {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: string;
  image: string;
  price: string;
  description: string;
  available: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Appointment {
  id: string;
  psychologistName: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}
