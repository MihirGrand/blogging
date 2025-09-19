/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable jsx-a11y/alt-text */
// @ts-nocheck
"use client";

import React, { useState, useRef } from "react";
import {
  ComponentBlock,
  TitleContent,
  ParagraphContent,
  ImageContent,
  TableContent,
  HtmlCodeContent,
  OneColumnContent,
  TwoColumnContent,
  SeparatorContent,
  BulletListContent,
} from "@/types";
import { DroppableArea } from "./DroppableArea";
import { SortableComponent } from "./SortableComponent";
import { RichTextEditor } from "@/components/ui/RichTextEditor";
import { createComponent } from "@/lib/utils";

interface ComponentRendererProps {
  component: ComponentBlock;
  isEditing: boolean;
  onUpdate: (content: ComponentBlock["content"]) => void;
}

export function ComponentRenderer({ component, isEditing, onUpdate }: ComponentRendererProps) {
  switch (component.type) {
    case "title":
      return (
        <TitleComponent content={component.content} isEditing={isEditing} onUpdate={onUpdate} />
      );

    case "paragraph":
      return (
        <ParagraphComponent content={component.content} isEditing={isEditing} onUpdate={onUpdate} />
      );

    case "image":
      return (
        <ImageComponent content={component.content} isEditing={isEditing} onUpdate={onUpdate} />
      );

    case "table":
      return (
        <TableComponent content={component.content} isEditing={isEditing} onUpdate={onUpdate} />
      );

    case "htmlCode":
      return (
        <HtmlCodeComponent content={component.content} isEditing={isEditing} onUpdate={onUpdate} />
      );

    case "oneColumn":
      return (
        <OneColumnComponent
          content={component.content}
          isEditing={isEditing}
          onUpdate={onUpdate}
          componentId={component.id}
        />
      );

    case "twoColumn":
      return (
        <TwoColumnComponent
          content={component.content}
          isEditing={isEditing}
          onUpdate={onUpdate}
          componentId={component.id}
        />
      );

    case "separator":
      return (
        <SeparatorComponent content={component.content} isEditing={isEditing} onUpdate={onUpdate} />
      );

    case "bulletList":
      return (
        <BulletListComponent
          content={component.content}
          isEditing={isEditing}
          onUpdate={onUpdate}
        />
      );

    default:
      return <div>Unknown component type</div>;
  }
}

function TitleComponent({
  content,
  isEditing,
  onUpdate,
}: {
  content: TitleContent;
  isEditing: boolean;
  onUpdate: (content: TitleContent) => void;
}) {
  const [localContent, setLocalContent] = useState(content);

  const handleTextChange = (text: string) => {
    const updated = { ...localContent, text };
    setLocalContent(updated);
    onUpdate(updated);
  };

  const handleLevelChange = (level: 1 | 2 | 3 | 4 | 5 | 6) => {
    const updated = { ...localContent, level };
    setLocalContent(updated);
    onUpdate(updated);
  };

  if (isEditing) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Level:</label>
          <select
            value={localContent.level}
            onChange={(e) => handleLevelChange(Number(e.target.value) as 1 | 2 | 3 | 4 | 5 | 6)}
            className="border border-gray-300 rounded px-2 py-1 text-sm text-gray-700"
          >
            {[1, 2, 3, 4, 5, 6].map((level) => (
              <option key={level} value={level}>
                H{level}
              </option>
            ))}
          </select>
        </div>
        <RichTextEditor
          value={localContent.text}
          onChange={handleTextChange}
          placeholder="Enter title..."
          allowedFormats={["bold", "italic", "underline", "fontSize", "fontFamily", "color"]}
        />
      </div>
    );
  }

  const headingClassName = `font-bold text-gray-900 ${
    localContent.level === 1
      ? "text-3xl"
      : localContent.level === 2
      ? "text-2xl"
      : localContent.level === 3
      ? "text-xl"
      : localContent.level === 4
      ? "text-lg"
      : localContent.level === 5
      ? "text-base"
      : "text-sm"
  }`;

  // In preview mode, render the HTML content directly
  switch (localContent.level) {
    case 1:
      return (
        <h1
          className={headingClassName}
          dangerouslySetInnerHTML={{ __html: localContent.text }}
          style={{ color: "#111827" }}
        />
      );
    case 2:
      return (
        <h2
          className={headingClassName}
          dangerouslySetInnerHTML={{ __html: localContent.text }}
          style={{ color: "#111827" }}
        />
      );
    case 3:
      return (
        <h3
          className={headingClassName}
          dangerouslySetInnerHTML={{ __html: localContent.text }}
          style={{ color: "#111827" }}
        />
      );
    case 4:
      return (
        <h4
          className={headingClassName}
          dangerouslySetInnerHTML={{ __html: localContent.text }}
          style={{ color: "#111827" }}
        />
      );
    case 5:
      return (
        <h5
          className={headingClassName}
          dangerouslySetInnerHTML={{ __html: localContent.text }}
          style={{ color: "#111827" }}
        />
      );
    case 6:
      return (
        <h6
          className={headingClassName}
          dangerouslySetInnerHTML={{ __html: localContent.text }}
          style={{ color: "#111827" }}
        />
      );
    default:
      return (
        <h1
          className={headingClassName}
          dangerouslySetInnerHTML={{ __html: localContent.text }}
          style={{ color: "#111827" }}
        />
      );
  }
}

function ParagraphComponent({
  content,
  isEditing,
  onUpdate,
}: {
  content: ParagraphContent;
  isEditing: boolean;
  onUpdate: (content: ParagraphContent) => void;
}) {
  const [localContent, setLocalContent] = useState(content);

  const handleTextChange = (text: string) => {
    const updated = { ...localContent, text };
    setLocalContent(updated);
    onUpdate(updated);
  };

  if (isEditing) {
    return (
      <RichTextEditor
        value={localContent.text}
        onChange={handleTextChange}
        placeholder="Enter paragraph text..."
        allowedFormats={["bold", "italic", "underline", "fontSize", "fontFamily", "color"]}
      />
    );
  }

  // In preview mode, render the HTML content directly
  return (
    <div
      className="text-gray-800 leading-relaxed prose prose-sm max-w-none"
      dangerouslySetInnerHTML={{ __html: localContent.text }}
      style={
        {
          color: "#1f2937",
        } as React.CSSProperties
      }
    />
  );
}

function ImageComponent({
  content,
  isEditing,
  onUpdate,
}: {
  content: ImageContent;
  isEditing: boolean;
  onUpdate: (content: ImageContent) => void;
}) {
  const [localContent, setLocalContent] = useState(content);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const updated = { ...localContent, src: e.target?.result as string };
        setLocalContent(updated);
        onUpdate(updated);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (field: keyof ImageContent, value: string) => {
    const updated = { ...localContent, [field]: value };
    setLocalContent(updated);
    onUpdate(updated);
  };

  if (isEditing) {
    return (
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Image</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={localContent.src}
              onChange={(e) => handleInputChange("src", e.target.value)}
              placeholder="Image URL or upload file..."
              className="flex-1 border border-gray-300 rounded px-3 py-2"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-2 bg-gray-100 border border-gray-300 rounded hover:bg-gray-200 text-gray-700"
            >
              Upload
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Alt Text</label>
          <input
            type="text"
            value={localContent.alt}
            onChange={(e) => handleInputChange("alt", e.target.value)}
            placeholder="Describe the image..."
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Caption (optional)</label>
          <input
            type="text"
            value={localContent.caption || ""}
            onChange={(e) => handleInputChange("caption", e.target.value)}
            placeholder="Image caption..."
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
      </div>
    );
  }

  if (!localContent.src) {
    return (
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-500">
        No image selected
      </div>
    );
  }

  return (
    <figure className="text-center">
      <img
        src={localContent.src}
        alt={localContent.alt}
        className="max-w-full h-auto rounded-lg mx-auto"
      />
      {localContent.caption && (
        <figcaption className="mt-2 text-sm text-gray-600 italic">
          {localContent.caption}
        </figcaption>
      )}
    </figure>
  );
}

function TableComponent({
  content,
  isEditing,
  onUpdate,
}: {
  content: TableContent;
  isEditing: boolean;
  onUpdate: (content: TableContent) => void;
}) {
  const [localContent, setLocalContent] = useState(content);

  const addColumn = () => {
    const updated = {
      headers: [...localContent.headers, `Header ${localContent.headers.length + 1}`],
      rows: localContent.rows.map((row) => [...row, ""]),
    };
    setLocalContent(updated);
    onUpdate(updated);
  };

  const addRow = () => {
    const updated = {
      ...localContent,
      rows: [...localContent.rows, new Array(localContent.headers.length).fill("")],
    };
    setLocalContent(updated);
    onUpdate(updated);
  };

  const updateHeader = (index: number, value: string) => {
    const updated = {
      ...localContent,
      headers: localContent.headers.map((h, i) => (i === index ? value : h)),
    };
    setLocalContent(updated);
    onUpdate(updated);
  };

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    const updated = {
      ...localContent,
      rows: localContent.rows.map((row, ri) =>
        ri === rowIndex ? row.map((cell, ci) => (ci === colIndex ? value : cell)) : row
      ),
    };
    setLocalContent(updated);
    onUpdate(updated);
  };

  if (isEditing) {
    return (
      <div className="space-y-3">
        <div className="flex gap-2">
          <button
            onClick={addColumn}
            className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
          >
            Add Column
          </button>
          <button
            onClick={addRow}
            className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 text-sm"
          >
            Add Row
          </button>
        </div>
        <div className="border border-gray-300 rounded overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {localContent.headers.map((header, index) => (
                  <th key={index} className="border-b border-gray-300">
                    <input
                      type="text"
                      value={header}
                      onChange={(e) => updateHeader(index, e.target.value)}
                      className="w-full px-3 py-2 bg-transparent border-none focus:outline-none font-semibold"
                    />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {localContent.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="border-b border-gray-300">
                      <input
                        type="text"
                        value={cell}
                        onChange={(e) => updateCell(rowIndex, cellIndex, e.target.value)}
                        className="w-full px-3 py-2 border-none focus:outline-none"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-300 rounded-lg">
        <thead className="bg-gray-50">
          <tr>
            {localContent.headers.map((header, index) => (
              <th
                key={index}
                className="px-4 py-2 text-left font-semibold text-gray-900 border-b border-gray-300"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {localContent.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-gray-200">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-4 py-2 text-gray-800">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function HtmlCodeComponent({
  content,
  isEditing,
  onUpdate,
}: {
  content: HtmlCodeContent;
  isEditing: boolean;
  onUpdate: (content: HtmlCodeContent) => void;
}) {
  const [localContent, setLocalContent] = useState(content);

  const handleHtmlChange = (html: string) => {
    const updated = { ...localContent, html };
    setLocalContent(updated);
    onUpdate(updated);
  };

  if (isEditing) {
    return (
      <div className="space-y-3">
        <label className="block text-sm font-medium">HTML Code</label>
        <textarea
          value={localContent.html}
          onChange={(e) => handleHtmlChange(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 min-h-32 font-mono text-sm resize-vertical"
          placeholder="Enter HTML code..."
        />
        <div className="text-xs text-gray-500">Preview:</div>
        <div
          className="border border-gray-200 rounded p-3 bg-gray-50"
          dangerouslySetInnerHTML={{ __html: localContent.html }}
        />
      </div>
    );
  }

  return (
    <div
      className="html-content text-gray-900"
      dangerouslySetInnerHTML={{ __html: localContent.html }}
    />
  );
}

function OneColumnComponent({
  content,
  isEditing,
  onUpdate,
  componentId,
}: {
  content: OneColumnContent;
  isEditing: boolean;
  onUpdate: (content: OneColumnContent) => void;
  componentId: string;
}) {
  // Use component ID to make container ID stable and unique
  const containerId = `onecolumn-${componentId}`;

  const handleChildrenChange = (newChildren: ComponentBlock[]) => {
    onUpdate({ children: newChildren });
  };

  return (
    <div className="p-4 bg-gray-50 rounded">
      <p className="text-sm text-gray-600 mb-2">One Column Container</p>
      <div className="bg-white rounded p-4 min-h-24 border-2 border-dashed border-gray-300">
        <DroppableArea id={containerId}>
          {content.children.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-4">Drop components here</p>
          ) : (
            <div className="space-y-4">
              {content.children.map((child) => (
                <SortableComponent
                  key={child.id}
                  component={child}
                  onUpdate={(id: string, childContent: ComponentBlock["content"]) => {
                    const updatedChildren = content.children.map((c) =>
                      c.id === id ? { ...c, content: childContent } : c
                    );
                    handleChildrenChange(updatedChildren);
                  }}
                  onDelete={(id: string) => {
                    const updatedChildren = content.children.filter((c) => c.id !== id);
                    handleChildrenChange(updatedChildren);
                  }}
                  onDuplicate={(id: string) => {
                    const componentToDuplicate = content.children.find((c) => c.id === id);
                    if (componentToDuplicate) {
                      const newComponent = createComponent(componentToDuplicate.type);
                      newComponent.content = JSON.parse(
                        JSON.stringify(componentToDuplicate.content)
                      );
                      const originalIndex = content.children.findIndex((c) => c.id === id);
                      const updatedChildren = [...content.children];
                      updatedChildren.splice(originalIndex + 1, 0, newComponent);
                      handleChildrenChange(updatedChildren);
                    }
                  }}
                />
              ))}
            </div>
          )}
        </DroppableArea>
      </div>
    </div>
  );
}

function TwoColumnComponent({
  content,
  isEditing,
  onUpdate,
  componentId,
}: {
  content: TwoColumnContent;
  isEditing: boolean;
  onUpdate: (content: TwoColumnContent) => void;
  componentId: string;
}) {
  const leftContainerId = `twocolumn-left-${componentId}`;
  const rightContainerId = `twocolumn-right-${componentId}`;

  const handleLeftColumnChange = (newChildren: ComponentBlock[]) => {
    onUpdate({ ...content, leftColumn: newChildren });
  };

  const handleRightColumnChange = (newChildren: ComponentBlock[]) => {
    onUpdate({ ...content, rightColumn: newChildren });
  };

  return (
    <div className="p-4 bg-gray-50 rounded">
      <p className="text-sm text-gray-600 mb-2">Two Column Container</p>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded p-4 min-h-20 border-2 border-dashed border-gray-300">
          <DroppableArea id={leftContainerId}>
            {content.leftColumn.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-3">
                Drop components in left column
              </p>
            ) : (
              <div className="space-y-4">
                {content.leftColumn.map((child) => (
                  <SortableComponent
                    key={child.id}
                    component={child}
                    onUpdate={(id: string, childContent: ComponentBlock["content"]) => {
                      const updatedChildren = content.leftColumn.map((c) =>
                        c.id === id ? { ...c, content: childContent } : c
                      );
                      handleLeftColumnChange(updatedChildren);
                    }}
                    onDelete={(id: string) => {
                      const updatedChildren = content.leftColumn.filter((c) => c.id !== id);
                      handleLeftColumnChange(updatedChildren);
                    }}
                    onDuplicate={(id: string) => {
                      const componentToDuplicate = content.leftColumn.find((c) => c.id === id);
                      if (componentToDuplicate) {
                        const newComponent = createComponent(componentToDuplicate.type);
                        newComponent.content = JSON.parse(
                          JSON.stringify(componentToDuplicate.content)
                        );
                        const originalIndex = content.leftColumn.findIndex((c) => c.id === id);
                        const updatedChildren = [...content.leftColumn];
                        updatedChildren.splice(originalIndex + 1, 0, newComponent);
                        handleLeftColumnChange(updatedChildren);
                      }
                    }}
                  />
                ))}
              </div>
            )}
          </DroppableArea>
        </div>

        <div className="bg-white rounded p-4 min-h-20 border-2 border-dashed border-gray-300">
          <DroppableArea id={rightContainerId}>
            {content.rightColumn.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-3">
                Drop components in right column
              </p>
            ) : (
              <div className="space-y-4">
                {content.rightColumn.map((child) => (
                  <SortableComponent
                    key={child.id}
                    component={child}
                    onUpdate={(id: string, childContent: ComponentBlock["content"]) => {
                      const updatedChildren = content.rightColumn.map((c) =>
                        c.id === id ? { ...c, content: childContent } : c
                      );
                      handleRightColumnChange(updatedChildren);
                    }}
                    onDelete={(id: string) => {
                      const updatedChildren = content.rightColumn.filter((c) => c.id !== id);
                      handleRightColumnChange(updatedChildren);
                    }}
                    onDuplicate={(id: string) => {
                      const componentToDuplicate = content.rightColumn.find((c) => c.id === id);
                      if (componentToDuplicate) {
                        const newComponent = createComponent(componentToDuplicate.type);
                        newComponent.content = JSON.parse(
                          JSON.stringify(componentToDuplicate.content)
                        );
                        const originalIndex = content.rightColumn.findIndex((c) => c.id === id);
                        const updatedChildren = [...content.rightColumn];
                        updatedChildren.splice(originalIndex + 1, 0, newComponent);
                        handleRightColumnChange(updatedChildren);
                      }
                    }}
                  />
                ))}
              </div>
            )}
          </DroppableArea>
        </div>
      </div>
    </div>
  );
}

function SeparatorComponent({
  content,
  isEditing,
  onUpdate,
}: {
  content: SeparatorContent;
  isEditing: boolean;
  onUpdate: (content: SeparatorContent) => void;
}) {
  const [localContent, setLocalContent] = useState(content);

  const handleStyleChange = (style: "plain" | "line" | "dots" | "wave") => {
    const updated = { ...localContent, style };
    setLocalContent(updated);
    onUpdate(updated);
  };

  const handleThicknessChange = (thickness: "thin" | "medium" | "thick") => {
    const updated = { ...localContent, thickness };
    setLocalContent(updated);
    onUpdate(updated);
  };

  if (isEditing) {
    return (
      <div className="space-y-3 p-4 border border-gray-300 rounded bg-gray-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Style:</label>
            <select
              value={localContent.style}
              onChange={(e) =>
                handleStyleChange(e.target.value as "plain" | "line" | "dots" | "wave")
              }
              className="border border-gray-300 rounded px-2 py-1 text-sm text-gray-700"
            >
              <option value="plain">Plain</option>
              <option value="line">Line</option>
              <option value="dots">Dots</option>
              <option value="wave">Wave</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Thickness:</label>
            <select
              value={localContent.thickness || "medium"}
              onChange={(e) => handleThicknessChange(e.target.value as "thin" | "medium" | "thick")}
              className="border border-gray-300 rounded px-2 py-1 text-sm text-gray-700"
            >
              <option value="thin">Thin</option>
              <option value="medium">Medium</option>
              <option value="thick">Thick</option>
            </select>
          </div>
        </div>
        <div className="flex justify-center py-4">
          <SeparatorPreview
            style={localContent.style}
            thickness={localContent.thickness || "medium"}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center py-4">
      <SeparatorPreview style={localContent.style} thickness={localContent.thickness || "medium"} />
    </div>
  );
}

function SeparatorPreview({
  style,
  thickness,
}: {
  style: "plain" | "line" | "dots" | "wave";
  thickness: "thin" | "medium" | "thick";
}) {
  const getThickness = () => {
    switch (thickness) {
      case "thin":
        return "1px";
      case "thick":
        return "3px";
      default:
        return "2px"; // medium
    }
  };

  const getFontSize = () => {
    switch (thickness) {
      case "thin":
        return "0.875rem"; // text-sm
      case "thick":
        return style === "dots" ? "1.5rem" : "1.25rem"; // text-2xl : text-xl
      default:
        return style === "dots" ? "1.125rem" : "1rem"; // text-lg : text-base
    }
  };

  const getContent = () => {
    switch (style) {
      case "plain":
        return (
          <hr
            style={{
              border: "none",
              backgroundColor: "#9ca3af", // gray-400
              height: getThickness(),
              width: "100%",
              margin: 0,
            }}
          />
        );
      case "line":
        return (
          <hr
            style={{
              border: "none",
              background: "linear-gradient(90deg, transparent, #9ca3af, transparent)",
              height: getThickness(),
              width: "100%",
              margin: 0,
            }}
          />
        );
      case "dots":
        return (
          <span
            style={{
              color: "#9ca3af", // gray-400
              fontSize: getFontSize(),
              letterSpacing: "0.5rem",
            }}
          >
            • • •
          </span>
        );
      case "wave":
        return (
          <span
            style={{
              color: "#9ca3af", // gray-400
              fontSize: getFontSize(),
              letterSpacing: "0.3rem",
            }}
          >
            ～～～
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
      }}
    >
      {getContent()}
    </div>
  );
}

function BulletListComponent({
  content,
  isEditing,
  onUpdate,
}: {
  content: BulletListContent;
  isEditing: boolean;
  onUpdate: (content: BulletListContent) => void;
}) {
  const [localContent, setLocalContent] = useState(content);

  const handleStyleChange = (style: BulletListContent["style"]) => {
    const updated = { ...localContent, style };
    setLocalContent(updated);
    onUpdate(updated);
  };

  const handleSpacingChange = (spacing: "compact" | "normal" | "relaxed") => {
    const updated = { ...localContent, spacing };
    setLocalContent(updated);
    onUpdate(updated);
  };

  const handleItemsChange = (items: string[]) => {
    const updated = { ...localContent, items };
    setLocalContent(updated);
    onUpdate(updated);
  };

  const addItem = () => {
    const newItems = [...localContent.items, "New item"];
    handleItemsChange(newItems);
  };

  const removeItem = (index: number) => {
    const newItems = localContent.items.filter((_, i) => i !== index);
    handleItemsChange(newItems);
  };

  const updateItem = (index: number, text: string) => {
    const newItems = localContent.items.map((item, i) => (i === index ? text : item));
    handleItemsChange(newItems);
  };

  const moveItem = (fromIndex: number, toIndex: number) => {
    const newItems = [...localContent.items];
    const [removed] = newItems.splice(fromIndex, 1);
    newItems.splice(toIndex, 0, removed);
    handleItemsChange(newItems);
  };

  if (isEditing) {
    return (
      <div className="space-y-4 p-4 border border-gray-300 rounded bg-gray-50">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Style:</label>
            <select
              value={localContent.style}
              onChange={(e) => handleStyleChange(e.target.value as BulletListContent["style"])}
              className="border border-gray-300 rounded px-2 py-1 text-sm text-gray-700"
            >
              <optgroup label="Bullets">
                <option value="disc">● Disc</option>
                <option value="circle">○ Circle</option>
                <option value="square">■ Square</option>
                <option value="none">None</option>
              </optgroup>
              <optgroup label="Numbers">
                <option value="decimal">1. Decimal</option>
                <option value="decimal-leading-zero">01. Zero-padded</option>
              </optgroup>
              <optgroup label="Letters">
                <option value="lower-alpha">a. Lowercase</option>
                <option value="upper-alpha">A. Uppercase</option>
              </optgroup>
              <optgroup label="Roman">
                <option value="lower-roman">i. Lowercase</option>
                <option value="upper-roman">I. Uppercase</option>
              </optgroup>
              <optgroup label="Greek">
                <option value="lower-greek">α. Greek</option>
              </optgroup>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Spacing:</label>
            <select
              value={localContent.spacing || "normal"}
              onChange={(e) =>
                handleSpacingChange(e.target.value as "compact" | "normal" | "relaxed")
              }
              className="border border-gray-300 rounded px-2 py-1 text-sm text-gray-700"
            >
              <option value="compact">Compact</option>
              <option value="normal">Normal</option>
              <option value="relaxed">Relaxed</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Items:</label>
            <button
              onClick={addItem}
              className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
            >
              Add Item
            </button>
          </div>

          <div className="space-y-2">
            {localContent.items.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-sm text-gray-500 w-8">{index + 1}.</span>
                <input
                  type="text"
                  value={item}
                  onChange={(e) => updateItem(index, e.target.value)}
                  className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm"
                  placeholder="List item text..."
                />
                <div className="flex gap-1">
                  {index > 0 && (
                    <button
                      onClick={() => moveItem(index, index - 1)}
                      className="p-1 text-gray-500 hover:text-gray-700 text-xs"
                      title="Move up"
                    >
                      ↑
                    </button>
                  )}
                  {index < localContent.items.length - 1 && (
                    <button
                      onClick={() => moveItem(index, index + 1)}
                      className="p-1 text-gray-500 hover:text-gray-700 text-xs"
                      title="Move down"
                    >
                      ↓
                    </button>
                  )}
                  <button
                    onClick={() => removeItem(index)}
                    className="p-1 text-red-500 hover:text-red-700 text-xs"
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t pt-3">
          <div className="text-sm font-medium text-gray-700 mb-2">Preview:</div>
          <BulletListPreview
            items={localContent.items}
            style={localContent.style}
            spacing={localContent.spacing || "normal"}
          />
        </div>
      </div>
    );
  }

  return (
    <BulletListPreview
      items={localContent.items}
      style={localContent.style}
      spacing={localContent.spacing || "normal"}
    />
  );
}

function BulletListPreview({
  items,
  style,
  spacing,
}: {
  items: string[];
  style: BulletListContent["style"];
  spacing: "compact" | "normal" | "relaxed";
}) {
  const isOrderedList = [
    "decimal",
    "decimal-leading-zero",
    "lower-alpha",
    "upper-alpha",
    "lower-roman",
    "upper-roman",
    "lower-greek",
  ].includes(style);
  const Tag = isOrderedList ? "ol" : "ul";

  const getListStyle = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      paddingLeft: "1.5rem",
      margin: spacing === "compact" ? "0.5rem 0" : spacing === "relaxed" ? "1.5rem 0" : "1rem 0",
      listStyleType: style,
    };

    return baseStyle;
  };

  const getItemStyle = (): React.CSSProperties => {
    return {
      margin:
        spacing === "compact" ? "0.25rem 0" : spacing === "relaxed" ? "0.75rem 0" : "0.5rem 0",
      color: "#1f2937", // gray-900
    };
  };

  return (
    <Tag style={getListStyle()}>
      {items.map((item, index) => (
        <li key={index} style={getItemStyle()}>
          {item}
        </li>
      ))}
    </Tag>
  );
}
