export interface Universe {
  id: string;
  slug: string;
  name: string;
  emoji: string;
  genre: string[];
  tagline: string;
  description: string;
  bgClass: string;
  accentColor: string;
  rating: number;
  activeUsers: number;
  chapters: number;
  totalAdventures: number;
  characters: Character[];
  storylines: Storyline[];
}

export interface Character {
  id: string;
  name: string;
  role: string;
  emoji: string;
  universe: string;
  personality: string;
  description: string;
  relations: string;
  skills: string[];
  initialTrust: number;
  mood: "friendly" | "neutral" | "hostile" | "analytical";
  systemPrompt: string;
}

export interface Storyline {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  players: number;
  featured?: boolean;
  icon: string;
}

export interface PlayerCharacter {
  name: string;
  alias: string;
  age: number;
  origin: string;
  backstory: string;
  traits: string;
  characterClass: string;
  stats: {
    fuerza: number;
    inteligencia: number;
    carisma: number;
    sigilo: number;
    resistencia: number;
  };
  skills: string[];
  goal: string;
  universeId: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface GameSession {
  id: string;
  universeId: string;
  characterId: string;
  playerCharacter: PlayerCharacter;
  messages: Message[];
  relations: {
    trust: number;
    bond: number;
    tension: number;
  };
  decisions: Decision[];
  chapter: number;
  createdAt: Date;
}

export interface Decision {
  id: string;
  text: string;
  impact: "positive" | "negative" | "neutral";
  timestamp: Date;
}
