export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  products?: Product[];
}

export interface Product {
  link: string;
  title: string;
}

export interface ApiResponse {
  message: string;
  items?: Product[];
}
