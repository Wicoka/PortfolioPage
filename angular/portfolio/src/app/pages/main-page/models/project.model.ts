// Public site of a project that is live. `label` is the visible link text (the bare host).
export interface ProjectLink {
  href: string;
  label: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  outcome: string;
  tags: string[];
  image: string;
  link?: ProjectLink;
}
