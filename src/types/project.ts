import { IconType } from "react-icons";

export interface Technology {
  icon: IconType;
  name: string;
  color: string;
}

export interface Feature {
  title: string;
  description: string;
}

export interface Decision {
  title: string;
  problem: string;
  decision: string;
  result: string;
}

export interface Project {
  slug: string;
  name: string;
  description: string;
  technologies: Technology[];
  image: string;
  images?: string[];
  source_code_link: string;
  live_link?: string;
  demo_note?: string;
  category: "full-stack" | "frontend";
  featured?: boolean;
  aiAssisted: boolean;
  decisions?: Decision[];
  features: Feature[];
  highlights?: Feature[];
}
