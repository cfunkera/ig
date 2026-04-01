import { 
  Home, 
  Users, 
  MessageSquare, 
  Palette, 
  Feather, 
  Languages, 
  HeartHandshake, 
  UserCircle 
} from 'lucide-react';

export interface LanguageWord {
  id: number;
  word: string;
  meaning: string;
  pron: string;
  cat: string;
  ex: string;
}

export const LANGUAGE_DATA: LanguageWord[] = [
  { id: 1, word: "hú·yu", meaning: "Greetings / Hello", pron: "HOO-yoo", cat: "Greetings", ex: "Hú·yu, relatives of the circle." },
  { id: 2, word: "má·ta", meaning: "Thank you", pron: "MAH-tah", cat: "Phrases", ex: "Má·ta for sharing your light." },
  { id: 3, word: "ʔó·ṭo", meaning: "Water", pron: "OH-toh", cat: "Nature", ex: "ʔó·ṭo nourishes all life." },
  { id: 4, word: "kú·ni", meaning: "Elder / Knowledge Keeper", pron: "KOO-nee", cat: "People", ex: "Listen to the kú·ni." },
  { id: 5, word: "čá·wi", meaning: "Cedar Tree", pron: "CHAH-wee", cat: "Nature", ex: "The čá·wi protects our homes." }
];

export type PageType = 'home' | 'directory' | 'community' | 'art' | 'wisdom' | 'language' | 'resources' | 'profile';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'directory', label: 'Directory', icon: Users },
  { id: 'community', label: 'Community', icon: MessageSquare },
  { id: 'art', label: 'Art Market', icon: Palette },
  { id: 'wisdom', label: 'Wisdom', icon: Feather },
  { id: 'language', label: 'Language Lab', icon: Languages },
  { id: 'resources', label: 'Resources', icon: HeartHandshake },
  { id: 'profile', label: 'Profile', icon: UserCircle },
] as const;
