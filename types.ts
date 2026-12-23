
export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface Chapter {
  number: string;
  title: string;
  description: string;
  pages: string;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
  renewalPrice?: string;
}
