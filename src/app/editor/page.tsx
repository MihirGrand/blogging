/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
// @ts-nocheck
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BlogPost, BlogProject, ComponentBlock } from "@/types";
import { createNewPost, generateSlug } from "@/lib/utils";
import { exportEleventyBlog, exportBuiltEleventyBlog } from "@/lib/eleventy";
import { EditorCanvas } from "@/components/editor/EditorCanvas";
import { Button } from "@/components/ui/Button";
import { DialogContent } from "@/components/ui/Dialog";
import {
  Save,
  Plus,
  Download,
  Upload,
  Settings,
  FileText,
  Trash2,
  Edit,
  Calendar,
  Tag,
  Eye,
  Home,
  ArrowLeft,
} from "lucide-react";
import { saveAs } from "file-saver";

export default function BlogEditor() {
  const [project, setProject] = useState<BlogProject>({
    posts: [],
    settings: {
      title: "My Blog",
      description: "A blog created with Next.js and Eleventy",
      author: "Blog Author",
      headerPhp: "",
      footerPhp: "",
    },
  });

  const [currentPost, setCurrentPost] = useState<BlogPost | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showPostManager, setShowPostManager] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedProject = localStorage.getItem("blog-project");
    if (savedProject) {
      try {
        const parsed = JSON.parse(savedProject);
        setProject(parsed);
        if (parsed.posts.length > 0) {
          setCurrentPost(parsed.posts[0]);
        }
      } catch (error) {
        console.error("Failed to load saved project:", error);
      }
    }
  }, []);

  // Save to localStorage whenever project changes
  useEffect(() => {
    localStorage.setItem("blog-project", JSON.stringify(project));
  }, [project]);

  // Auto-save current post changes to project
  useEffect(() => {
    if (currentPost) {
      setProject((prevProject) => {
        // Only update if the post has actually changed
        const existingPost = prevProject.posts.find((post) => post.id === currentPost.id);
        if (existingPost && JSON.stringify(existingPost) !== JSON.stringify(currentPost)) {
          return {
            ...prevProject,
            posts: prevProject.posts.map((post) =>
              post.id === currentPost.id ? currentPost : post
            ),
          };
        }
        return prevProject;
      });
    }
  }, [currentPost]);

  const handleNewPost = () => {
    const newPost = createNewPost();
    const updatedProject = {
      ...project,
      posts: [...project.posts, newPost],
    };
    setProject(updatedProject);
    setCurrentPost(newPost);
    setShowPostManager(false);
  };

  const handleSavePost = () => {
    if (!currentPost) return;

    const updatedProject = {
      ...project,
      posts: project.posts.map((post) => (post.id === currentPost.id ? currentPost : post)),
    };
    setProject(updatedProject);
    alert("Post saved!");
  };

  const handleDeletePost = (postId: string) => {
    if (confirm("Are you sure you want to delete this post?")) {
      const updatedProject = {
        ...project,
        posts: project.posts.filter((post) => post.id !== postId),
      };
      setProject(updatedProject);

      if (currentPost?.id === postId) {
        setCurrentPost(updatedProject.posts[0] || null);
      }
    }
  };

  const handlePostTitleChange = (title: string) => {
    if (!currentPost) return;

    const updatedPost = {
      ...currentPost,
      title,
      slug: generateSlug(title),
    };
    setCurrentPost(updatedPost);
  };

  const handlePostTagsChange = (tagsString: string) => {
    if (!currentPost) return;

    const tags = tagsString
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag);
    const updatedPost = {
      ...currentPost,
      tags,
    };
    setCurrentPost(updatedPost);
  };

  const handlePostExcerptChange = (excerpt: string) => {
    if (!currentPost) return;

    const updatedPost = {
      ...currentPost,
      excerpt,
    };
    setCurrentPost(updatedPost);
  };

  const handlePostUpdate = (updates: Partial<BlogPost>) => {
    if (!currentPost) return;

    const updatedPost = {
      ...currentPost,
      ...updates,
    };
    setCurrentPost(updatedPost);
  };

  const handleComponentsChange = (components: ComponentBlock[]) => {
    if (!currentPost) return;

    const updatedPost = {
      ...currentPost,
      content: components,
    };
    setCurrentPost(updatedPost);
  };

  const handleExportBlog = async () => {
    try {
      const blob = await exportBuiltEleventyBlog(project);
      saveAs(blob, `blog.zip`);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Export failed. Please try again.");
    }
  };

  const handleExportSource = async () => {
    try {
      const blob = await exportEleventyBlog(project);
      saveAs(blob, `${generateSlug(project.settings.title)}-source.zip`);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Export failed. Please try again.");
    }
  };

  const renderPostPreview = (post: BlogPost): React.ReactNode[] => {
    return post.content
      .map((component) => {
        switch (component.type) {
          case "title":
            const level = component.content.level || 1;
            const headingClasses =
              level === 1
                ? "text-3xl"
                : level === 2
                ? "text-2xl"
                : level === 3
                ? "text-xl"
                : "text-lg";

            if (level === 1)
              return (
                <h1
                  key={component.id}
                  className={`${headingClasses} font-bold mb-4`}
                  dangerouslySetInnerHTML={{ __html: component.content.text }}
                />
              );
            if (level === 2)
              return (
                <h2
                  key={component.id}
                  className={`${headingClasses} font-bold mb-4`}
                  dangerouslySetInnerHTML={{ __html: component.content.text }}
                />
              );
            if (level === 3)
              return (
                <h3
                  key={component.id}
                  className={`${headingClasses} font-bold mb-4`}
                  dangerouslySetInnerHTML={{ __html: component.content.text }}
                />
              );
            if (level === 4)
              return (
                <h4
                  key={component.id}
                  className={`${headingClasses} font-bold mb-4`}
                  dangerouslySetInnerHTML={{ __html: component.content.text }}
                />
              );
            if (level === 5)
              return (
                <h5
                  key={component.id}
                  className={`${headingClasses} font-bold mb-4`}
                  dangerouslySetInnerHTML={{ __html: component.content.text }}
                />
              );
            return (
              <h6
                key={component.id}
                className={`${headingClasses} font-bold mb-4`}
                dangerouslySetInnerHTML={{ __html: component.content.text }}
              />
            );

          case "paragraph":
            return (
              <p
                key={component.id}
                className="mb-4 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: component.content.text }}
              />
            );

          case "image":
            return (
              <div key={component.id} className="mb-4">
                {component.content.src && (
                  <img
                    src={component.content.src}
                    alt={component.content.alt}
                    className="max-w-full h-auto rounded-lg"
                  />
                )}
                {component.content.caption && (
                  <p className="text-sm text-gray-600 mt-2 text-center italic">
                    {component.content.caption}
                  </p>
                )}
              </div>
            );

          case "table":
            return (
              <div key={component.id} className="mb-4 overflow-x-auto">
                <table className="min-w-full border-collapse border border-gray-300">
                  <thead>
                    <tr>
                      {component.content.headers?.map((header: string, i: number) => (
                        <th
                          key={i}
                          className="border border-gray-300 px-4 py-2 bg-gray-100 font-semibold"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {component.content.rows?.map((row: string[], i: number) => (
                      <tr key={i}>
                        {row.map((cell, j) => (
                          <td key={j} className="border border-gray-300 px-4 py-2">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case "htmlCode":
            return (
              <div
                key={component.id}
                className="mb-4"
                dangerouslySetInnerHTML={{ __html: component.content.html }}
              />
            );

          case "oneColumn":
            return (
              <div key={component.id} className="mb-4 p-4 bg-gray-50 rounded-lg">
                {component.content.children?.map((child: ComponentBlock) =>
                  renderPostPreview({ content: [child] } as BlogPost)
                )}
              </div>
            );

          case "twoColumn":
            return (
              <div key={component.id} className="mb-4 grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  {component.content.leftColumn?.map((child: ComponentBlock) =>
                    renderPostPreview({ content: [child] } as BlogPost)
                  )}
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  {component.content.rightColumn?.map((child: ComponentBlock) =>
                    renderPostPreview({ content: [child] } as BlogPost)
                  )}
                </div>
              </div>
            );

          default:
            return null;
        }
      })
      .filter(Boolean);
  };

  const handleImportProject = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        setProject(imported);
        setCurrentPost(imported.posts[0] || null);
        alert("Project imported successfully!");
      } catch (error) {
        console.error("Import failed:", error);
        alert("Import failed. Please check the file format.");
      }
    };
    reader.readAsText(file);
  };

  const handleExportProject = () => {
    const dataStr = JSON.stringify(project, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    saveAs(blob, `${generateSlug(project.settings.title)}-project.json`);
  };

  return (
    <div className="h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 flex-shrink-0">
        <div className="mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <ArrowLeft size={16} />
                  Back to Home
                </Button>
              </Link>
              <h1 className="text-xl font-bold text-gray-900">Blog Editor</h1>
              {currentPost && (
                <span className="text-sm text-gray-500">Editing: {currentPost.title}</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Button
                onPress={() => setShowPostManager(true)}
                className="flex items-center gap-2 bg-[#26247b] cursor-pointer"
              >
                <FileText size={16} />
                Posts
              </Button>

              <Button onPress={handleNewPost} className="flex items-center gap-2 cursor-pointer">
                <Plus size={16} />
                New Post
              </Button>

              <Button
                onPress={handleSavePost}
                isDisabled={!currentPost}
                className="flex items-center gap-2 bg-[#26247b] cursor-pointer"
              >
                <Save size={16} />
                Save
              </Button>

              <Button
                onPress={() => setShowPreview(true)}
                isDisabled={!currentPost}
                className="flex items-center gap-2 bg-[#26247b] cursor-pointer"
              >
                <Eye size={16} />
                Preview
              </Button>

              <Button
                onPress={() => setShowSettings(true)}
                className="flex items-center gap-2 bg-[#26247b] cursor-pointer"
              >
                <Settings size={16} className="text-white" />
              </Button>

              <Button
                onPress={handleExportBlog}
                className="flex items-center gap-2 bg-[#26247b] cursor-pointer"
              >
                <Download size={16} />
                Export Built Site
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {currentPost ? (
          <div className="h-full">
            {/* Editor Canvas */}
            <EditorCanvas
              components={currentPost.content}
              onComponentsChange={handleComponentsChange}
              currentPost={currentPost}
              onPostUpdate={handlePostUpdate}
            />
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <FileText size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No post selected</h3>
              <p className="text-gray-500 mb-4">Create a new post to start editing</p>
              <Button onPress={handleNewPost} className="inline-flex items-center gap-2">
                <Plus size={16} />
                Create New Post
              </Button>
            </div>
          </div>
        )}
      </main>

      {/* Post Manager Modal */}
      {showPostManager && (
        <DialogContent
          title="Manage Posts"
          onClose={() => setShowPostManager(false)}
          className="max-w-2xl max-h-96 overflow-auto"
          isOpen={showPostManager}
        >
          <div className="space-y-2">
            {project.posts.map((post) => (
              <div
                key={post.id}
                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                  currentPost?.id === post.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    onClick={() => {
                      setCurrentPost(post);
                      setShowPostManager(false);
                    }}
                    className="flex-1"
                  >
                    <h3 className="font-medium">{post.title}</h3>
                    <p className="text-sm text-gray-500">
                      {new Date(post.date).toLocaleDateString()} • {post.tags.length} tags
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onPress={() => handleDeletePost(post.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            ))}

            {project.posts.length === 0 && (
              <p className="text-gray-500 text-center py-8">
                No posts created yet. Create your first post to get started.
              </p>
            )}
          </div>
        </DialogContent>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <DialogContent
          title="Blog Settings"
          onClose={() => setShowSettings(false)}
          className="w-[85vw] max-w-5xl h-[85vh] overflow-auto"
          isOpen={showSettings}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Blog Title</label>
              <input
                type="text"
                value={project.settings.title}
                onChange={(e) =>
                  setProject({
                    ...project,
                    settings: { ...project.settings, title: e.target.value },
                  })
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={project.settings.description}
                onChange={(e) =>
                  setProject({
                    ...project,
                    settings: { ...project.settings, description: e.target.value },
                  })
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                rows={2}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
              <input
                type="text"
                value={project.settings.author}
                onChange={(e) =>
                  setProject({
                    ...project,
                    settings: { ...project.settings, author: e.target.value },
                  })
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Header PHP File Path
                </label>
                <input
                  type="text"
                  value={project.settings.headerPhpPath || ""}
                  onChange={(e) =>
                    setProject({
                      ...project,
                      settings: { ...project.settings, headerPhpPath: e.target.value },
                    })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-sm"
                  placeholder="../header.php"
                />
                <p className="text-xs text-gray-500 mt-1">Relative path to header.php file</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Footer PHP File Path
                </label>
                <input
                  type="text"
                  value={project.settings.footerPhpPath || ""}
                  onChange={(e) =>
                    setProject({
                      ...project,
                      settings: { ...project.settings, footerPhpPath: e.target.value },
                    })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-sm"
                  placeholder="../footer.php"
                />
                <p className="text-xs text-gray-500 mt-1">Relative path to footer.php file</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Default Thumbnail (used when a post has none)
              </label>
              {project.settings.defaultThumbnail && (
                <div className="mb-2">
                  <img
                    src={project.settings.defaultThumbnail}
                    alt="default thumbnail preview"
                    className="h-32 w-full object-cover rounded border"
                  />
                </div>
              )}
              <div className="flex items-center gap-2 flex-wrap">
                <div>
                  <input
                    id="default-thumbnail-file"
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const fd = new FormData();
                        fd.append("file", file);
                        const res = await fetch("/api/upload", { method: "POST", body: fd });
                        const data = await res.json();
                        if (data?.dataUrl) {
                          setProject((prev) => ({
                            ...prev,
                            settings: { ...prev.settings, defaultThumbnail: data.dataUrl },
                          }));
                        }
                      } catch (err) {
                        console.error("Default thumbnail upload failed", err);
                      }
                    }}
                    className="hidden"
                  />
                  <label
                    htmlFor="default-thumbnail-file"
                    className="inline-flex items-center px-3 py-2 text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 cursor-pointer shadow-sm"
                  >
                    Choose File
                  </label>
                </div>
                {project.settings.defaultThumbnail && (
                  <button
                    type="button"
                    onClick={() =>
                      setProject((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, defaultThumbnail: undefined },
                      }))
                    }
                    className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-gray-800"
                    aria-label="Remove default thumbnail"
                    title="Remove default thumbnail"
                  >
                    ×
                  </button>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">If unset, a generated SVG will be used.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Header PHP File Content (optional)
              </label>
              <textarea
                value={project.settings.headerPhp || ""}
                onChange={(e) =>
                  setProject({
                    ...project,
                    settings: { ...project.settings, headerPhp: e.target.value },
                  })
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-sm"
                rows={4}
                placeholder="<?php /* Your header PHP code */ ?>"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Footer PHP File Content (optional)
              </label>
              <textarea
                value={project.settings.footerPhp || ""}
                onChange={(e) =>
                  setProject({
                    ...project,
                    settings: { ...project.settings, footerPhp: e.target.value },
                  })
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-sm"
                rows={4}
                placeholder="<?php /* Your footer PHP code */ ?>"
              />
            </div>

            <div className="flex gap-2 pt-4">
              <input
                type="file"
                accept=".json"
                onChange={handleImportProject}
                className="hidden"
                id="import-project"
              />
              <label
                htmlFor="import-project"
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors"
              >
                <Upload size={16} />
                Import Project
              </label>

              <Button
                onPress={handleExportProject}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Download size={16} />
                Export Project
              </Button>
            </div>
          </div>
        </DialogContent>
      )}

      {/* Preview Modal */}
      {showPreview && currentPost && (
        <DialogContent
          title={`Preview: ${currentPost.title}`}
          onClose={() => setShowPreview(false)}
          className="w-[90vw] max-w-6xl h-[90vh] overflow-auto"
          isOpen={showPreview}
        >
          <div className="text-sm text-gray-500 mb-4">How your blog post will look to readers</div>

          <div>
            {/* Post Header */}
            <div className="mb-8 pb-6 border-b">
              <h1 className="text-4xl font-bold mb-4">{currentPost.title}</h1>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  {new Date(currentPost.date).toLocaleDateString()}
                </div>
                {currentPost.tags.length > 0 && (
                  <div className="flex items-center gap-1">
                    <Tag size={16} />
                    {currentPost.tags.join(", ")}
                  </div>
                )}
              </div>

              {currentPost.excerpt && (
                <p className="text-lg text-gray-700 italic">{currentPost.excerpt}</p>
              )}
            </div>

            {/* Post Content */}
            <div className="prose prose-lg max-w-none">
              {project.settings.headerPhp && (
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    📄 Header PHP will be included here: <code>{project.settings.headerPhp}</code>
                  </p>
                </div>
              )}

              {renderPostPreview(currentPost)}

              {project.settings.footerPhp && (
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    📄 Footer PHP will be included here: <code>{project.settings.footerPhp}</code>
                  </p>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      )}
    </div>
  );
}
