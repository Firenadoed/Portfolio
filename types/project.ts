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
  SiPostgresql,
  SiLaravel,
  SiPhp,
  SiMysql,
  SiRust,
  SiVite,
  SiThreedotjs,
  SiJavascript,
  SiHtml5,
  SiPython,
  SiFastapi,
  SiCloudflare,
} from "react-icons/si";

export type TechIcon = {
  name: string;
  icon: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectChallenge = {
  challenge: string;
  solution: string;
};

export type ProjectBenchmarkMetric = {
  value: string;
  label: string;
  detail?: string;
};

export type ProjectBenchmarks = {
  summary: string;
  metrics: ProjectBenchmarkMetric[];
  chartImage?: string;
  chartCaption?: string;
};

export type Project = {
  slug: string;
  title: string;
  image: string;
  video?: string;
  shortDescription: string;
  status: string;
  techStack: TechIcon[];
  liveUrl: string;
  gallery: string[];
  galleryCaptions?: string[];
  benchmarks?: ProjectBenchmarks;
  features: ProjectFeature[];
  challenges: ProjectChallenge[];
  sections: {
    architecture: string;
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
  postgresql: SiPostgresql,
  tailwind: SiTailwindcss,
  leaflet: SiLeaflet,
  express: SiExpress,
  laravel: SiLaravel,
  php: SiPhp,
  mysql: SiMysql,
  rust: SiRust,
  vite: SiVite,
  threejs: SiThreedotjs,
  javascript: SiJavascript,
  html5: SiHtml5,
  python: SiPython,
  fastapi: SiFastapi,
  cloudflare: SiCloudflare,
};