
export interface Project {
  id: string;
  title: string;
  category: 'Real Project' | 'Exploration';
  tags: string[];
  studio: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  isCurrent: boolean;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  icon?: string;
}

export interface Achievement {
  id: string;
  title: string;
  detail: string;
  year?: string;
}
