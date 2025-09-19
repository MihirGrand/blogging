/* eslint-disable @typescript-eslint/no-explicit-any */
// @ts-nocheck
import { ComponentBlock, ComponentType, BlogPost } from "@/types";
import { format } from "date-fns";
import slugify from "slugify";

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const createComponent = (type: ComponentType): ComponentBlock => {
  const id = generateId();

  const defaultContent = {
    oneColumn: { children: [] },
    twoColumn: { leftColumn: [], rightColumn: [] },
    title: { text: "New Title", level: 1 },
    paragraph: { text: "Enter your text here..." },
    image: { src: "", alt: "", caption: "" },
    table: { headers: ["Header 1", "Header 2"], rows: [["Cell 1", "Cell 2"]] },
    htmlCode: { html: "<div>Custom HTML</div>" },
    separator: { style: "plain" as const, thickness: "medium" as const },
    bulletList: {
      items: ["First item", "Second item", "Third item"],
      style: "disc" as const,
      spacing: "normal" as const,
    },
  };

  return {
    id,
    type,
    content: defaultContent[type],
    order: 0,
  };
};

export const generateSlug = (title: string): string => {
  return slugify(title, {
    lower: true,
    strict: true,
    remove: /[*+~.()'"!:@]/g,
  });
};

export const createNewPost = (title: string = "New Post"): BlogPost => {
  const now = new Date();
  return {
    id: generateId(),
    title,
    content: [],
    date: now.toISOString(),
    tags: [],
    slug: generateSlug(title),
    excerpt: "",
  };
};

export const formatDate = (date: string): string => {
  return format(new Date(date), "MMM dd, yyyy");
};

export const componentToHtml = (component: ComponentBlock): string => {
  switch (component.type) {
    case "title":
      const level = component.content.level || 1;
      return `<h${level}>${component.content.text}</h${level}>`;

    case "paragraph":
      return `<p>${component.content.text}</p>`;

    case "image":
      const caption = component.content.caption
        ? `<figcaption>${component.content.caption}</figcaption>`
        : "";
      return `<figure><img src="${component.content.src}" alt="${component.content.alt}" />${caption}</figure>`;

    case "table":
      const headers = component.content.headers.map((h: string) => `<th>${h}</th>`).join("");
      const rows = component.content.rows
        .map((row: string[]) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
        .join("");
      return `<table><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`;

    case "htmlCode":
      return component.content.html;

    case "separator":
      const style = component.content.style || "plain";
      const thickness = component.content.thickness || "medium";
      return `<div class="separator separator-${style} separator-${thickness}"></div>`;

    case "bulletList":
      const listStyle = component.content.style || "disc";
      const spacing = component.content.spacing || "normal";
      const items = component.content.items || [];
      const listTag = [
        "decimal",
        "decimal-leading-zero",
        "lower-alpha",
        "upper-alpha",
        "lower-roman",
        "upper-roman",
        "lower-greek",
      ].includes(listStyle)
        ? "ol"
        : "ul";
      const itemsHtml = items.map((item: string) => `<li>${item}</li>`).join("");
      return `<${listTag} class="bullet-list bullet-list-${listStyle} bullet-list-${spacing}">${itemsHtml}</${listTag}>`;

    case "oneColumn":
      const childrenHtml = component.content.children.map(componentToHtml).join("\n");
      return `<div class="one-column">${childrenHtml}</div>`;

    case "twoColumn":
      const leftHtml = component.content.leftColumn.map(componentToHtml).join("\n");
      const rightHtml = component.content.rightColumn.map(componentToHtml).join("\n");
      return `<div class="two-column"><div class="column-left">${leftHtml}</div><div class="column-right">${rightHtml}</div></div>`;

    default:
      return "";
  }
};

export const generateUniqueSlug = (title: string, existingSlugs: Set<string>): string => {
  const baseSlug = generateSlug(title);
  let uniqueSlug = baseSlug;
  let counter = 1;

  while (existingSlugs.has(uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter}`;
    counter++;
  }

  existingSlugs.add(uniqueSlug);
  return uniqueSlug;
};
