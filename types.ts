
export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Plan {
  name: string;
  price: string;
  pricePeriod?: string;
  description: string;
  features: string[];
  isFeatured: boolean;
}

export interface Module {
  id: string;
  title: string;
  lessons: string[];
}

export interface Course {
  id: number;
  title: string;
  description: string; // Short description for card
  longDescription: string; // Long description for detail page
  instructor: {
    name: string;
    image: string;
    bio: string;
  };
  duration: string;
  imageUrl: string;
  price: number;
  whatYoullLearn: string[];
  prerequisites: string[];
  curriculum: Module[];
}


export interface ThreatAnalysis {
    riskLevel: 'Low' | 'Medium' | 'High' | 'Critical' | 'Unknown';
    summary: string;
    recommendations: string[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  wide: boolean;
  overview: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
}
