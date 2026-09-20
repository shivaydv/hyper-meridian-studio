export interface GalleryItem {
  type: "image" | "video";
  url: string;
  title?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  categories?: string[];
  image?: string;
  video?: string;
  year: string;
  featured?: boolean;
  description?: string;
  liveUrl?: string;
  hasCaseStudy?: boolean;
  role?: string;
  client?: string;
  gallery?: GalleryItem[];
}
