
export enum Category {
  INNOVATION = '创新与创业',
  SPACE = '太空与火星',
  AI = '人工智能',
  TESLA = '特斯拉与能源',
  X = 'X (Twitter) 与言论',
  PHILOSOPHY = '哲学与人生',
  CONTROVERSY = '争议性话题',
  POLITICS = '政治与政府'
}

export interface Quote {
  id: string;
  text: string;
  translation: string;
  category: Category;
  source?: string;
}

export interface Transcript {
  id: string;
  title: string;
  date: string;
  host?: string;
  content: string;
  summary: string;
  tags: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
