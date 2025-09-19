export interface BlogPost {
  id: string;
  title: string;
  content: ComponentBlock[];
  date: string;
  tags: string[];
  slug: string;
  excerpt?: string;
  // Optional thumbnail URL/path (relative to site or external URL)
  thumbnail?: string;
}

export interface ComponentBlock {
  id: string;
  type: ComponentType;
  content:
    | TitleContent
    | ParagraphContent
    | ImageContent
    | TableContent
    | HtmlCodeContent
    | SeparatorContent
    | BulletListContent
    | OneColumnContent
    | TwoColumnContent;
  order: number;
}

export type ComponentType =
  | "oneColumn"
  | "twoColumn"
  | "title"
  | "paragraph"
  | "image"
  | "table"
  | "htmlCode"
  | "separator"
  | "bulletList";

export interface OneColumnContent {
  children: ComponentBlock[];
}

export interface TwoColumnContent {
  leftColumn: ComponentBlock[];
  rightColumn: ComponentBlock[];
}

export interface TitleContent {
  text: string;
  level: 1 | 2 | 3 | 4 | 5 | 6;
}

export interface ParagraphContent {
  text: string;
}

export interface ImageContent {
  src: string;
  alt: string;
  caption?: string;
}

export interface TableContent {
  headers: string[];
  rows: string[][];
}

export interface HtmlCodeContent {
  html: string;
}

export interface SeparatorContent {
  style: "plain" | "line" | "dots" | "wave";
  thickness?: "thin" | "medium" | "thick";
}

export interface BulletListContent {
  items: string[];
  style:
    | "disc"
    | "circle"
    | "square"
    | "decimal"
    | "decimal-leading-zero"
    | "lower-alpha"
    | "upper-alpha"
    | "lower-roman"
    | "upper-roman"
    | "lower-greek"
    | "none";
  spacing?: "compact" | "normal" | "relaxed";
}

export interface BlogProject {
  posts: BlogPost[];
  settings: {
    title: string;
    description: string;
    author: string;
    headerPhp?: string;
    footerPhp?: string;
    headerPhpPath?: string;
    footerPhpPath?: string;
    // Optional default thumbnail (data URL or URL) used when a post has none
    defaultThumbnail?: string;
  };
}
