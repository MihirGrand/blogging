"use client";

import React, { useRef, useEffect, useState } from "react";
import { Bold, Italic, Underline, Type, Palette } from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  allowedFormats?: ("bold" | "italic" | "underline" | "fontSize" | "fontFamily" | "color")[];
  className?: string;
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Enter text...",
  allowedFormats = ["bold", "italic", "underline", "fontSize", "fontFamily", "color"],
  className = "",
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState({
    bold: false,
    italic: false,
    underline: false,
  });

  // Update editor content when value prop changes
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  // Update active states when selection changes
  const updateActiveStates = () => {
    if (!editorRef.current) return;

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    setIsActive({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
    });
  };

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleKeyUp = () => {
    updateActiveStates();
  };

  const handleMouseUp = () => {
    updateActiveStates();
  };

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    updateActiveStates();
    handleInput();
  };

  const toggleBold = () => execCommand("bold");
  const toggleItalic = () => execCommand("italic");
  const toggleUnderline = () => execCommand("underline");

  const applyFontSize = (size: string) => {
    // Convert px to relative size for document.execCommand
    const sizeMap: { [key: string]: string } = {
      "12px": "1",
      "14px": "2",
      "16px": "3",
      "18px": "4",
      "20px": "5",
      "24px": "6",
      "32px": "7",
    };
    execCommand("fontSize", sizeMap[size] || "3");
  };

  const applyColor = (color: string) => {
    execCommand("foreColor", color);
  };

  const applyFontFamily = (family: string) => {
    execCommand("fontName", family);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Formatting Toolbar */}
      <div className="flex flex-wrap gap-2 p-2 bg-gray-50 rounded border">
        {allowedFormats.includes("bold") && (
          <button
            type="button"
            onClick={toggleBold}
            className={`p-2 rounded transition-colors ${
              isActive.bold
                ? "bg-blue-500 text-white hover:bg-blue-600"
                : "text-gray-700 hover:bg-gray-200 hover:text-gray-900"
            }`}
            title="Bold"
          >
            <Bold size={16} />
          </button>
        )}

        {allowedFormats.includes("italic") && (
          <button
            type="button"
            onClick={toggleItalic}
            className={`p-2 rounded transition-colors ${
              isActive.italic
                ? "bg-blue-500 text-white hover:bg-blue-600"
                : "text-gray-700 hover:bg-gray-200 hover:text-gray-900"
            }`}
            title="Italic"
          >
            <Italic size={16} />
          </button>
        )}

        {allowedFormats.includes("underline") && (
          <button
            type="button"
            onClick={toggleUnderline}
            className={`p-2 rounded transition-colors ${
              isActive.underline
                ? "bg-blue-500 text-white hover:bg-blue-600"
                : "text-gray-700 hover:bg-gray-200 hover:text-gray-900"
            }`}
            title="Underline"
          >
            <Underline size={16} />
          </button>
        )}

        {allowedFormats.includes("fontSize") && (
          <div className="flex items-center gap-1">
            <Type size={16} className="text-gray-600" />
            <select
              onChange={(e) => applyFontSize(e.target.value)}
              className="text-sm border border-gray-300 rounded px-2 py-1 text-gray-700"
              defaultValue=""
            >
              <option value="" disabled>
                Size
              </option>
              <option value="12px">12px</option>
              <option value="14px">14px</option>
              <option value="16px">16px</option>
              <option value="18px">18px</option>
              <option value="20px">20px</option>
              <option value="24px">24px</option>
              <option value="32px">32px</option>
            </select>
          </div>
        )}

        {allowedFormats.includes("fontFamily") && (
          <select
            onChange={(e) => applyFontFamily(e.target.value)}
            className="text-sm border border-gray-300 rounded px-2 py-1 text-gray-700"
            defaultValue=""
          >
            <option value="" disabled>
              Font
            </option>
            <option value="Arial, sans-serif">Arial</option>
            <option value="Georgia, serif">Georgia</option>
            <option value="Times New Roman, serif">Times New Roman</option>
            <option value="Courier New, monospace">Courier New</option>
            <option value="Helvetica, sans-serif">Helvetica</option>
            <option value="Verdana, sans-serif">Verdana</option>
          </select>
        )}

        {allowedFormats.includes("color") && (
          <div className="flex items-center gap-1">
            <Palette size={16} className="text-gray-600" />
            <select
              onChange={(e) => applyColor(e.target.value)}
              className="text-sm border border-gray-300 rounded px-2 py-1 text-gray-700"
              defaultValue=""
            >
              <option value="" disabled>
                Color
              </option>
              <option value="#000000">Black</option>
              <option value="#374151">Gray</option>
              <option value="#dc2626">Red</option>
              <option value="#059669">Green</option>
              <option value="#2563eb">Blue</option>
              <option value="#7c3aed">Purple</option>
              <option value="#ea580c">Orange</option>
              <option value="#0891b2">Cyan</option>
            </select>
          </div>
        )}
      </div>

      {/* Rich Text Editor */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onKeyUp={handleKeyUp}
        onMouseUp={handleMouseUp}
        className="w-full border border-gray-300 rounded px-3 py-2 min-h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 leading-relaxed rich-text-editor"
        style={{
          wordWrap: "break-word",
          overflowWrap: "break-word",
        }}
        data-placeholder={placeholder}
        suppressContentEditableWarning
      />

      <style jsx>{`
        .rich-text-editor:empty::before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
          font-style: italic;
        }
      `}</style>
    </div>
  );
}
