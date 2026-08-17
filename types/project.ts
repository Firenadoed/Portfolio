// types/project.ts
import { IconType } from "react-icons";
import {
  SiTypescript,
  SiReact,
  SiExpo,
  SiNextdotjs,
  SiNodedotjs,
  SiSupabase,
  SiTailwindcss,
  SiLeaflet,
  SiExpress,
} from "react-icons/si";

export type TechIcon = {
  name: string;
  icon: string;
};

export type Project = {
  slug: string;
  title: string;
  image: string;
  shortDescription: string;
  status: string;
  techStack: TechIcon[];
  liveUrl: string;
  gallery: string[];
  sections: {
    overview: string;
  };
};

export type IconMap = Record<string, IconType>;

// Icon mapping - can be used anywhere
export const iconMap: IconMap = {
  typescript: SiTypescript,
  react: SiReact,
  expo: SiExpo,
  nextjs: SiNextdotjs,
  node: SiNodedotjs,
  supabase: SiSupabase,
  tailwind: SiTailwindcss,
  leaflet: SiLeaflet,
  express: SiExpress,
};