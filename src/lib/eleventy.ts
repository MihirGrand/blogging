import { BlogProject, BlogPost } from "@/types";
import { componentToHtml, formatDate, generateUniqueSlug } from "./utils";
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import JSZip from "jszip";

// Eleventy config
export const generateEleventyConfig = (project: BlogProject): string => {
  return `module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("images");

  eleventyConfig.addFilter("dateDisplay", function(dateObj) {
    return new Date(dateObj).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  });

  eleventyConfig.addFilter("excerpt", function(content) {
    if(!content) return '';
    const text = content.replace(/<[^>]*>/g, '');
    return text.length > 150 ? text.substring(0, 150) + '...' : text;
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };
};`;
};

// package.json
export const generatePackageJson = (): string => {
  return JSON.stringify(
    {
      name: "eleventy-blog",
      version: "1.0.0",
      description: "Generated Eleventy blog",
      scripts: {
        build: "eleventy",
        serve: "eleventy --serve",
        start: "eleventy --serve",
      },
      dependencies: {
        "@11ty/eleventy": "^2.0.1",
      },
    },
    null,
    2
  );
};

// Base layout
export const generateBaseLayout = (project: BlogProject): string => {
  const headerInclude = project.settings.headerPhp ? `{% include "header.php" %}` : ``;

  const footerInclude = project.settings.footerPhp ? `{% include "footer.php" %}` : ``;

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{% if title %}{{ title }} - {% endif %}${project.settings.title}</title>
    <meta name="description" content="{% if excerpt %}{{ excerpt }}{% else %}${project.settings.description}{% endif %}">
    <link rel="stylesheet" href="/assets/style.css">
</head>
<body>
    ${headerInclude}
    
    <main>
        {{ content | safe }}
    </main>
    
    ${footerInclude}
</body>
</html>`;
};

// Post layout
export const generatePostLayout = (): string => {
  return `---
layout: base.njk
---

<article class="post">
    <header class="post-header">
        <h1>{{ title }}</h1>
        <div class="post-meta">
            <time datetime="{{ date | date('YYYY-MM-DD') }}">{{ date | dateDisplay }}</time>
            {% if tags %}
            <div class="tags">
                {% for tag in tags %}
                <span class="tag">#{{ tag }}</span>
                {% endfor %}
            </div>
            {% endif %}
      {% if thumbnail %}
      <div class="post-thumbnail">
        <img src="blog/{{ thumbnail }}" alt="{{ title }} thumbnail" />
      </div>
      {% endif %}
        </div>
    </header>
    
    <div class="post-content">
        {{ content | safe }}
    </div>
</article>`;
};

// Index page
export const generateIndexPage = (project: BlogProject): string => {
  return `---
layout: base.njk
title: Home
---

<div class="home">
    <header class="hero">
        <h1>${project.settings.title}</h1>
        <p>${project.settings.description}</p>
    </header>

    <div class="search-container">
        <input type="text" id="search" placeholder="Search posts..." />
    </div>

    <section class="posts">
        {% for post in collections.posts | reverse %}
        <article class="post-preview">
            {% if post.data.thumbnail %}
            <div class="post-thumb"><img src="blog/{{ post.data.thumbnail }}" alt="{{ post.data.title }} thumbnail"/></div>
            {% endif %}
            <h2><a href="{{ post.url }}">{{ post.data.title }}</a></h2>
            <div class="post-meta">
                <time datetime="{{ post.data.date | date('YYYY-MM-DD') }}">{{ post.data.date | dateDisplay }}</time>
                {% if post.data.tags %}
                <div class="tags">
                    {% for tag in post.data.tags %}
                    <span class="tag">#{{ tag }}</span>
                    {% endfor %}
                </div>
                {% endif %}
            </div>
            {% if post.data.excerpt %}
            <p class="excerpt">{{ post.data.excerpt }}</p>
            {% else %}
            <p class="excerpt">{{ post.templateContent | excerpt }}</p>
            {% endif %}
        </article>
        {% endfor %}
    </section>
</div>

<script>
document.getElementById('search').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const posts = document.querySelectorAll('.post-preview');
    
    posts.forEach(post => {
        const title = post.querySelector('h2').textContent.toLowerCase();
        const excerpt = post.querySelector('.excerpt').textContent.toLowerCase();
        const tags = Array.from(post.querySelectorAll('.tag')).map(tag => tag.textContent.toLowerCase());
        
        const matches = title.includes(searchTerm) || 
                       excerpt.includes(searchTerm) || 
                       tags.some(tag => tag.includes(searchTerm));
        
        post.style.display = matches ? 'block' : 'none';
    });
});
</script>`;
};

// Full CSS
export const generateCSS = (): string => {
  return `:root{--primary:#26247b;--muted:#718096;--card:#ffffff;--bg:#f7f8fc;--accent:rgba(38,36,123,0.08);--radius:12px}
.blog-container{padding:2.5rem 8vw;font-family:"Work Sans","Segoe UI Emoji","Apple Color Emoji",sans-serif;background:var(--bg);min-height:100vh}
.blog-hero{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:3.2rem;border-radius:16px;background:linear-gradient(180deg,rgba(38,36,123,0.06),transparent);margin-bottom:2.5rem}
.blog-title{font-size:2.6rem;font-weight:700;color:var(--primary);margin:0 0 0.4rem}
.blog-description{color:var(--muted);font-size:1.05rem;margin:0}
.search-container{width:100%;max-width:760px;margin:1.5rem auto 0}
.search-input{width:100%;padding:1rem 1.25rem;font-size:1.05rem;border-radius:1rem;border:2px solid rgba(38,36,123,0.08);box-shadow:0 6px 18px rgba(38,36,123,0.04);outline:none;transition:all 0.2s ease}
.search-input:focus{box-shadow:0 10px 30px rgba(38,36,123,0.08)}
.content-layout{display:grid;grid-template-columns:1fr 300px;gap:2rem;align-items:start}
main{min-width:0}
.featured-section{margin-bottom:1.75rem}
.featured-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem}
.post-preview{background:var(--card);border-radius:12px;padding:1.5rem;border:1px solid rgba(16,24,40,0.03);box-shadow:0 6px 18px rgba(16,24,40,0.03);transition:transform .18s ease,box-shadow .18s ease}
.post-preview:hover{transform:translateY(-4px);box-shadow:0 18px 50px rgba(16,24,40,0.06)}
.post-thumb{width:100%;height:160px;overflow:hidden;border-radius:10px;margin-bottom:0.9rem}
.post-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.post-preview h2,.post-preview h3{margin:0 0 0.6rem;font-size:1.15rem;color:#0f172a}
.post-preview h2 a,.post-preview h3 a{color:inherit;text-decoration:none}
.post-excerpt{color:#334155;line-height:1.6;font-size:0.96rem;margin-bottom:0.9rem}
.post-meta{display:flex;gap:0.75rem;align-items:center;color:var(--muted);font-size:0.9rem;margin-bottom:0.75rem}
.tag{background:transparent;color:var(--primary);border-radius:999px;padding:0.25rem 0.5rem;font-weight:600;font-size:0.85rem;border:1px solid rgba(38,36,123,0.08)}
.read-more{display:inline-block;padding:0.45rem 0.8rem;border-radius:999px;border:1px solid var(--primary);color:var(--primary);text-decoration:none;font-weight:600}
.sidebar{position:relative}
.tag-list{display:flex;flex-wrap:wrap;gap:0.5rem}
.tag-link{background:#fff;padding:0.35rem 0.7rem;border-radius:999px;border:1px solid rgba(16,24,40,0.04);cursor:pointer;color:var(--primary);font-weight:600}
.tag-link:hover{background:var(--accent)}
.section-title{font-size:1.5rem;font-weight:700;color:#0f172a;margin:0 0 0.75rem}
.site-footer{padding:2rem 0;margin-top:2rem;color:var(--muted);font-size:0.9rem;text-align:center}
.posts-list{display:flex;flex-direction:column;gap:1.5rem}
.post-list-item{display:flex;gap:1.5rem;align-items:flex-start}
.post-thumb-left{width:200px;height:120px;flex-shrink:0;margin-bottom:0}
.post-content-right{flex:1;min-width:0}
.post-content-right h2{margin-top:0}
.separator{margin:2rem 0;display:flex;align-items:center;justify-content:center}
.separator-plain{height:1px;width:100%;background:var(--muted)}
.separator-plain.separator-thin{height:1px}
.separator-plain.separator-medium{height:2px}
.separator-plain.separator-thick{height:3px}
.separator-line{height:1px;width:100%;background:linear-gradient(90deg,transparent,var(--muted),transparent)}
.separator-line.separator-thin{height:1px}
.separator-line.separator-medium{height:2px}
.separator-line.separator-thick{height:3px}
.separator-dots::before{content:"• • •";color:var(--muted);font-size:1.5rem;letter-spacing:0.5rem}
.separator-dots.separator-thin::before{font-size:1rem}
.separator-dots.separator-medium::before{font-size:1.5rem}
.separator-dots.separator-thick::before{font-size:2rem}
.separator-wave::before{content:"～～～";color:var(--muted);font-size:1.2rem;letter-spacing:0.3rem}
.separator-wave.separator-thin::before{font-size:1rem}
.separator-wave.separator-medium::before{font-size:1.2rem}
.separator-wave.separator-thick::before{font-size:1.5rem}
.bullet-list{margin:1rem 0;padding-left:1.5rem}
.bullet-list-compact{margin:0.5rem 0}
.bullet-list-compact li{margin:0.25rem 0}
.bullet-list-normal{margin:1rem 0}
.bullet-list-normal li{margin:0.5rem 0}
.bullet-list-relaxed{margin:1.5rem 0}
.bullet-list-relaxed li{margin:0.75rem 0}
.bullet-list-disc{list-style-type:disc}
.bullet-list-circle{list-style-type:circle}
.bullet-list-square{list-style-type:square}
.bullet-list-decimal{list-style-type:decimal}
.bullet-list-decimal-leading-zero{list-style-type:decimal-leading-zero}
.bullet-list-lower-alpha{list-style-type:lower-alpha}
.bullet-list-upper-alpha{list-style-type:upper-alpha}
.bullet-list-lower-roman{list-style-type:lower-roman}
.bullet-list-upper-roman{list-style-type:upper-roman}
.bullet-list-lower-greek{list-style-type:lower-greek}
.bullet-list-none{list-style-type:none}
@media (max-width:900px){.content-layout{grid-template-columns:1fr}.sidebar{order:2}.blog-hero{padding:2rem}}
@media (max-width:680px){.post-list-item{flex-direction:column;gap:1rem}.post-thumb-left{width:100%;height:160px}}
@media (max-width:520px){.blog-title{font-size:1.6rem}.search-container{padding:0 1rem}}`;
};

// Markdown generator
export const generatePostMarkdown = (post: BlogPost): string => {
  const frontMatter = `---
title: "${post.title}"
date: ${post.date}
tags: [${post.tags.map((tag) => `"${tag}"`).join(", ")}]
layout: post.njk
excerpt: "${post.excerpt || ""}"
---

`;

  const content = post.content.map(componentToHtml).join("\n\n");
  return frontMatter + content;
};

interface ProcessedExportPost {
  originalSlug: string;
  originalIndex: number; // Track original array position
  finalSlug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  thumbnail?: string; // resolved thumbnail path
}

// Built index page (extensionless)
export const generateBuiltIndexPage = (
  project: BlogProject,
  posts: ProcessedExportPost[]
): string => {
  const postsHtml = posts
    .map((p) => {
      const thumb = p.thumbnail || "images/default-thumbnail.svg";
      return `<article class=\"post-preview post-list-item\">
      <div class=\"post-thumb post-thumb-left\"><img src=\"blog/${thumb}\" alt=\"${
        p.title
      } thumbnail\"/></div>
      <div class=\"post-content-right\">
        <h2><a href=\"${p.finalSlug}\">${p.title}</a></h2>
        <div class=\"post-meta\">
          <div class=\"post-date\">
            <time datetime=\"${p.date}\">${formatDate(p.date)}</time>
          </div>
          ${
            p.tags.length > 0
              ? `<div class=\"tags\">${p.tags
                  .map((tag) => `<span class=\"tag\">${tag}</span>`)
                  .join("")}</div>`
              : ""
          }
        </div>
        <div class=\"post-excerpt\">${p.excerpt}</div>
        <a href=\"${p.finalSlug}\" class=\"read-more\">Read article</a>
      </div>
    </article>`;
    })
    .join("\n");
  // Aggregate tags server-side so the frontend has a reliable list
  const tagCounts: Record<string, number> = {};
  posts.forEach((p) => {
    (p.tags || []).forEach((t) => {
      if (!t) return;
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });

  const tagsJson = JSON.stringify(
    Object.entries(tagCounts)
      .map(([tag, count]) => ({ tag, count }))
      .sort((a: any, b: any) => b.count - a.count)
  );

  const headerPhpInclude = `<?php\n$headerPath = $_SERVER["DOCUMENT_ROOT"] . "/miltonweighing/header.php";\nif (file_exists($headerPath)) { include $headerPath; }\n?>`;
  const footerPhpInclude = `<?php\n$footerPath = $_SERVER["DOCUMENT_ROOT"] . "/miltonweighing/footer.php";\nif (file_exists($footerPath)) { include $footerPath; }\n?>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${project.settings.title}</title>
  <meta name="description" content="${project.settings.description}">
  <meta name="author" content="${project.settings.author}">
  <meta property="og:title" content="${project.settings.title}">
  <meta property="og:description" content="${project.settings.description}">
  <meta property="og:type" content="website">
  <link rel="stylesheet" href="assets/style.css">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📝</text></svg>">
</head>
<body>
  ${headerPhpInclude}
  <div class="blog-container">
    <!-- Hero + Search -->
    <section class="blog-hero">
      <h1 class="blog-title">${project.settings.title}</h1>
      <p class="blog-description">${project.settings.description}</p>

      <div class="search-container" style="margin-top: 1.5rem;">
        <input
          type="text"
          class="search-input"
          id="blogSearch"
          placeholder="Search the blog — try a topic, title, or tag"
          autocomplete="off"
        />
      </div>
    </section>

    <div class="content-layout">
      <main>
        <!-- Featured -->
        <section class="featured-section">
          <h2 class="section-title">Featured</h2>
          <div class="featured-grid">
            ${posts
              .slice(0, 3)
              .map((p) => {
                const thumb =
                  p.thumbnail && p.thumbnail.trim() !== ""
                    ? p.thumbnail
                    : "images/default-thumbnail.svg";
                return `<article class=\"post-preview\">\n      <div class=\"post-thumb\"><img src=\"blog/${thumb}\" alt=\"${
                  p.title
                } thumbnail\"/></div>\n      <h2><a href=\"blog/${p.finalSlug}\">${
                  p.title
                }</a></h2>\n      <div class=\"post-meta\">\n        <div class=\"post-date\">\n          <time datetime=\"${
                  p.date
                }\">${formatDate(p.date)}</time>\n        </div>\n        ${
                  p.tags.length > 0
                    ? `<div class=\"tags\">${p.tags
                        .map((tag) => `<span class=\"tag\">${tag}</span>`)
                        .join("")}</div>`
                    : ""
                }\n      </div>\n      <div class=\"post-excerpt\">${
                  p.excerpt
                }</div>\n      <a href=\"blog/${
                  p.finalSlug
                }\" class=\"read-more\">Read article</a>\n    </article>`;
              })
              .join("")}
          </div>
        </section>

        <!-- All Articles -->
        <section class="posts-section">
          <h2 class="section-title">All Articles</h2>
          <div class="posts-list" id="postsGrid">
            ${postsHtml}
          </div>
        </section>
      </main>

      <aside class="sidebar">
        <h3 style="margin-top: 0;">Tags</h3>
        <div class="tag-list" id="tagList"></div>
      </aside>
    </div>
  </div>
  <script>
    // Enhanced search functionality
    document.addEventListener('DOMContentLoaded', function() {
      const searchInput = document.getElementById('blogSearch');
      const postsGrid = document.getElementById('postsGrid');
      const noResults = document.getElementById('noResults');
      const posts = document.querySelectorAll('.post-preview');
      const tagListEl = document.getElementById('tagList');

      // Render tags provided by the export (server-side aggregated)
      const exportTags = ${tagsJson};
      if (tagListEl && exportTags && exportTags.length) {
        exportTags.forEach(item => {
          const tag = item.tag;
          const count = item.count;
          const btn = document.createElement('button');
          btn.className = 'tag-link';
          btn.textContent = tag + ' (' + count + ')';
          btn.addEventListener('click', () => {
            searchInput.value = tag.replace(/^#/, '');
            searchInput.dispatchEvent(new Event('input'));
            searchInput.focus();
          });
          tagListEl.appendChild(btn);
        });
      }

      function performSearch() {
        const searchTerm = (searchInput.value || '').toLowerCase().trim();
        let visibleCount = 0;

        posts.forEach(post => {
          // title may be in h2 or h3 and may use an <a>
          const titleEl = post.querySelector('h2 a, h3 a, h2, h3, a');
          const title = titleEl && titleEl.textContent ? titleEl.textContent.toLowerCase() : '';

          // excerpt may be in .post-excerpt or .excerpt
          const excerptEl = post.querySelector('.post-excerpt, .excerpt');
          const excerpt = excerptEl && excerptEl.textContent ? excerptEl.textContent.toLowerCase() : '';

          // tags
          const tagEls = post.querySelectorAll('.tag');
          const tags = tagEls && tagEls.length
            ? Array.from(tagEls).map(t => (t.textContent || '').toLowerCase()).join(' ')
            : '';

          const isMatch = !searchTerm ||
            title.includes(searchTerm) ||
            excerpt.includes(searchTerm) ||
            tags.includes(searchTerm);

          if (isMatch) {
            post.style.display = '';
            visibleCount++;
          } else {
            post.style.display = 'none';
          }
        });

        // Show/hide no results message
        if (noResults) {
          if (visibleCount === 0 && searchTerm) {
            noResults.style.display = 'block';
            if (postsGrid) postsGrid.style.display = 'none';
          } else {
            noResults.style.display = 'none';
            if (postsGrid) postsGrid.style.display = 'flex';
          }
        }
      }

      // Real-time search
      searchInput.addEventListener('input', performSearch);
      
      // Clear search on escape
      searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
          searchInput.value = '';
          performSearch();
          searchInput.blur();
        }
      });
    });
  </script>

  ${footerPhpInclude}
</body>
</html>`;
};

// Built post page
export const generateBuiltPostPage = (post: BlogPost, project: BlogProject): string => {
  const contentHtml = post.content.map(componentToHtml).join("\n\n");
  const headerPhpInclude = `<?php\n$headerPath = $_SERVER["DOCUMENT_ROOT"] . "/miltonweighing/header.php";\nif (file_exists($headerPath)) { include $headerPath; }\n?>`;
  const footerPhpInclude = `<?php\n$footerPath = $_SERVER["DOCUMENT_ROOT"] . "/miltonweighing/footer.php";\nif (file_exists($footerPath)) { include $footerPath; }\n?>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${post.title} - ${project.settings.title}</title>
  <meta name="description" content="${post.excerpt || post.title}">
  <meta name="author" content="${project.settings.author}">
  <link rel="stylesheet" href="assets/style.css">
  <base href="/miltonweighing/" />
</head>
<body>
  ${headerPhpInclude}
  <main class="main-content" style="padding: 8vw; margin-top: 2rem;">
    <article class="post">
      <header class="post-header">
        <h1>${post.title}</h1>
        <div class="post-meta">
          <time datetime="${post.date}">${formatDate(post.date)}</time>
          ${
            post.tags.length > 0
              ? `<div class="tags">${post.tags
                  .map((tag) => `<span class="tag">#${tag}</span>`)
                  .join("")}</div>`
              : ""
          }
        </div>
      </header>
      <div class="post-content">${contentHtml}</div>
    </article>
  </main>
  <footer class="site-footer"></footer>
  ${footerPhpInclude}
</body>
</html>`;
};

// Source export
export async function exportEleventyBlog(project: BlogProject): Promise<Blob> {
  const zip = new JSZip();
  zip.file(".eleventy.js", generateEleventyConfig(project));
  zip.file("package.json", generatePackageJson());
  const srcFolder = zip.folder("src");
  const includesFolder = srcFolder!.folder("_includes");
  const assetsFolder = zip.folder("assets");
  includesFolder!.file("base.njk", generateBaseLayout(project));
  includesFolder!.file("post.njk", generatePostLayout());
  srcFolder!.file("index.njk", generateIndexPage(project));
  assetsFolder!.file("style.css", generateCSS());
  if (project.settings.headerPhp) includesFolder!.file("header.php", project.settings.headerPhp);
  if (project.settings.footerPhp) includesFolder!.file("footer.php", project.settings.footerPhp);
  project.posts.forEach((post) => {
    const markdown = generatePostMarkdown(post);
    srcFolder!.file(`${post.slug}.md`, markdown);
  });
  zip.file("README.md", `# ${project.settings.title}\n\n${project.settings.description}\n`);
  return await zip.generateAsync({ type: "blob" });
}

// Built export
export async function exportBuiltEleventyBlog(project: BlogProject): Promise<Blob> {
  const zip = new JSZip();

  // Sanitize thumbnails: treat empty strings / whitespace as undefined so they fall back correctly
  const sanitizedProject: BlogProject = {
    ...project,
    posts: project.posts.map((p) => {
      const thumb = p.thumbnail && p.thumbnail.trim() !== "" ? p.thumbnail : undefined;
      return { ...p, thumbnail: thumb };
    }),
  };

  const existingSlugs = new Set<string>();
  const processed: ProcessedExportPost[] = sanitizedProject.posts.map((p, index) => {
    const finalSlug = generateUniqueSlug(p.title, existingSlugs);
    const html = p.content.map(componentToHtml).join("\n\n");
    const excerpt = p.excerpt?.trim().length
      ? p.excerpt
      : html.replace(/<[^>]*>/g, "").substring(0, 150) + (html.length > 150 ? "..." : "");
    return {
      originalSlug: p.slug,
      originalIndex: index, // Store original array position
      finalSlug,
      title: p.title,
      date: p.date,
      tags: p.tags || [],
      excerpt,
    };
  });

  const assetsFolder = zip.folder("assets")!;
  assetsFolder.file("style.css", generateCSS());
  const imagesFolder = zip.folder("images")!;
  //imagesFolder.file(".gitkeep", "# Place your images here\n");

  // Default thumbnail (prefer user-provided settings.defaultThumbnail if data URL)
  let defaultThumbnailPath = "images/default-thumbnail.svg";
  let wroteCustomDefault = false;
  if (
    sanitizedProject.settings.defaultThumbnail &&
    sanitizedProject.settings.defaultThumbnail.startsWith("data:")
  ) {
    const match = sanitizedProject.settings.defaultThumbnail.match(
      /^data:(image\/[^;]+);base64,(.*)$/
    );
    if (match) {
      const mime = match[1];
      const b64 = match[2];
      if (mime === "image/svg+xml") {
        imagesFolder.file("default-thumbnail.svg", b64, { base64: true });
        wroteCustomDefault = true;
      } else {
        const ext = mime.split("/")[1].split("+")[0] || "png";
        const fileName = `default-thumbnail.${ext}`;
        imagesFolder.file(fileName, b64, { base64: true });
        defaultThumbnailPath = `images/${fileName}`;
        wroteCustomDefault = true;
      }
    }
  }
  if (!wroteCustomDefault) {
    const defaultThumbSvg = `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1200\" height=\"630\" viewBox=\"0 0 1200 630\"><rect width=\"100%\" height=\"100%\" fill=\"#26247b\"/><text x=\"50%\" y=\"50%\" dominant-baseline=\"middle\" text-anchor=\"middle\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"48\" fill=\"#ffffff\">${sanitizedProject.settings.title}</text></svg>`;
    imagesFolder.file("default-thumbnail.svg", defaultThumbSvg);
  }

  // Prepare thumbnail mapping by writing any data-URL thumbnails into images folder
  const thumbnailByFinalSlug: Record<string, string> = {};
  processed.forEach((p) => {
    const originalPost = sanitizedProject.posts[p.originalIndex]; // Use index instead of slug lookup
    if (!originalPost) {
      thumbnailByFinalSlug[p.finalSlug] = defaultThumbnailPath;
      return;
    }
    let thumbnailPath = "";
    if (originalPost.thumbnail && originalPost.thumbnail.startsWith("data:")) {
      try {
        const matches = originalPost.thumbnail.match(/^data:(image\/[^;]+);base64,(.*)$/);
        if (matches) {
          const mime = matches[1];
          const b64 = matches[2];
          const ext = mime.split("/")[1].split("+")[0] || "png";
          const fileName = `${p.finalSlug}-thumbnail.${ext}`;
          imagesFolder.file(fileName, b64, { base64: true });
          thumbnailPath = `images/${fileName}`;
        }
      } catch (err) {
        console.error("Failed to write thumbnail for", p.finalSlug, err);
      }
    } else if (originalPost.thumbnail) {
      thumbnailPath = originalPost.thumbnail; // URL/path as-is
    }
    if (!thumbnailPath) thumbnailPath = defaultThumbnailPath;
    thumbnailByFinalSlug[p.finalSlug] = thumbnailPath;
  });

  processed.forEach((p) => {
    p.thumbnail = thumbnailByFinalSlug[p.finalSlug];
  });

  zip.file("index.php", generateBuiltIndexPage(sanitizedProject, processed));
  processed.forEach((p) => {
    const originalPost = sanitizedProject.posts[p.originalIndex] as BlogPost | undefined; // Use index instead of slug lookup
    if (!originalPost) return;
    const postToRender: BlogPost = {
      ...originalPost,
      slug: p.finalSlug,
      thumbnail: thumbnailByFinalSlug[p.finalSlug],
    };
    zip.file(`${p.finalSlug}.php`, generateBuiltPostPage(postToRender, sanitizedProject));
  });

  zip.file(
    ".htaccess",
    `RewriteEngine On
RewriteBase /miltonweighing/blog/

# If the request is not a directory or file, rewrite extensionless URLs to .php
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^([^/]+)$ $1.php [NC,L]

# Redirect .php requests to extensionless
RewriteCond %{THE_REQUEST} \s/([^\s]+)\.php [NC]
RewriteRule ^ %1 [R=301,L]

# Default index files
DirectoryIndex index.php index.html
`
  );

  if (sanitizedProject.settings.headerPhp)
    zip.file("header.php", sanitizedProject.settings.headerPhp);
  if (sanitizedProject.settings.footerPhp)
    zip.file("footer.php", sanitizedProject.settings.footerPhp);

  // Export project JSON (same as export project button)
  zip.file("project.json", JSON.stringify(sanitizedProject, null, 2));

  // Export blog-data.json for API/external use
  const blogData = processed.map((p) => {
    const originalPost = sanitizedProject.posts[p.originalIndex];
    const contentText = originalPost ? originalPost.content.map(componentToHtml).join("\n\n") : "";

    return {
      title: p.title,
      description: p.excerpt,
      content: contentText,
      date: p.date,
      tags: p.tags,
      slug: p.finalSlug,
      url: `blog/${p.finalSlug}.php`,
      category: "Blog Post",
    };
  });

  zip.file("blog-data.json", JSON.stringify(blogData, null, 2));

  // README removed per new requirement (flattened contents only)
  return await zip.generateAsync({ type: "blob" });
}
