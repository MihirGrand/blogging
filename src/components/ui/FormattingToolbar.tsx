"use client";

import React from "react";
import { Bold, Italic, Underline, Type, Palette } from "lucide-react";

interface FormattingToolbarProps {
  value: string;
  onChange: (value: string) => void;
  allowedFormats?: ("bold" | "italic" | "underline" | "fontSize" | "fontFamily" | "color")[];
}

export function FormattingToolbar({
  value,
  onChange,
  allowedFormats = ["bold", "italic", "underline", "fontSize", "fontFamily", "color"],
}: FormattingToolbarProps) {
  const [selectedText, setSelectedText] = React.useState("");
  const [selectionStart, setSelectionStart] = React.useState(0);
  const [selectionEnd, setSelectionEnd] = React.useState(0);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const handleSelectionChange = () => {
    if (textareaRef.current) {
      const start = textareaRef.current.selectionStart;
      const end = textareaRef.current.selectionEnd;
      setSelectionStart(start);
      setSelectionEnd(end);
      setSelectedText(value.substring(start, end));
    }
  };

  const wrapText = (tag: string, style?: string) => {
    if (selectionStart === selectionEnd) return; // No text selected

    const beforeText = value.substring(0, selectionStart);
    const selectedText = value.substring(selectionStart, selectionEnd);
    const afterText = value.substring(selectionEnd);

    let wrappedText;

    if (style) {
      // For style-based formatting (color, font-size, font-family)
      const spanStyleRegex = /<span[^>]*style="([^"]*)"[^>]*>(.*?)<\/span>/i;
      const spanMatch = selectedText.match(spanStyleRegex);

      if (spanMatch) {
        // Update existing span styles
        const existingStyles = spanMatch[1];
        const content = spanMatch[2];
        const styleProperty = style.split(":")[0].trim();

        // Parse existing styles
        const stylesObj: { [key: string]: string } = {};
        existingStyles.split(";").forEach((s) => {
          const [prop, val] = s.split(":").map((x) => x.trim());
          if (prop && val) stylesObj[prop] = val;
        });

        // Update or add the new style
        const newStyleValue = style.split(":")[1].trim();
        stylesObj[styleProperty] = newStyleValue;

        // Rebuild styles string
        const newStyles = Object.entries(stylesObj)
          .map(([prop, val]) => `${prop}: ${val}`)
          .join("; ");

        wrappedText = `<span style="${newStyles}">${content}</span>`;
      } else {
        // Wrap in new span with style, preserving any existing formatting
        wrappedText = `<span style="${style}">${selectedText}</span>`;
      }
    } else {
      // For semantic formatting (bold, italic, underline)
      const tagRegex = new RegExp(`<${tag}[^>]*>(.*?)</${tag}>`, "i");
      const match = selectedText.match(tagRegex);

      if (match) {
        // If already wrapped in this tag, unwrap it
        wrappedText = match[1];
      } else {
        // Wrap in the tag, preserving any existing formatting
        wrappedText = `<${tag}>${selectedText}</${tag}>`;
      }
    }

    onChange(beforeText + wrappedText + afterText);
  };

  const applyBold = () => wrapText("strong");
  const applyItalic = () => wrapText("em");
  const applyUnderline = () => wrapText("u");

  const applyFontSize = (size: string) => {
    wrapText("span", `font-size: ${size}`);
  };

  const applyFontFamily = (family: string) => {
    wrapText("span", `font-family: ${family}`);
  };

  const applyColor = (color: string) => {
    wrapText("span", `color: ${color}`);
  };

  return (
    <div className="space-y-3">
      {/* Formatting Toolbar */}
      <div className="flex flex-wrap gap-2 p-2 bg-gray-50 rounded border">
        {allowedFormats.includes("bold") && (
          <button
            type="button"
            onClick={applyBold}
            disabled={!selectedText}
            className="p-2 hover:bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 hover:text-gray-900"
            title="Bold"
          >
            <Bold size={16} />
          </button>
        )}

        {allowedFormats.includes("italic") && (
          <button
            type="button"
            onClick={applyItalic}
            disabled={!selectedText}
            className="p-2 hover:bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 hover:text-gray-900"
            title="Italic"
          >
            <Italic size={16} />
          </button>
        )}

        {allowedFormats.includes("underline") && (
          <button
            type="button"
            onClick={applyUnderline}
            disabled={!selectedText}
            className="p-2 hover:bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 hover:text-gray-900"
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
              disabled={!selectedText}
              className="text-sm border border-gray-300 rounded px-2 py-1 disabled:opacity-50 text-gray-700"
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
            disabled={!selectedText}
            className="text-sm border border-gray-300 rounded px-2 py-1 disabled:opacity-50 text-gray-700"
            defaultValue=""
          >
            <option value="" disabled>
              Font
            </option>
            <option value="Arial, sans-serif">Arial</option>
            <option value="Georgia, serif">Georgia</option>
            <option value="'Times New Roman', serif">Times New Roman</option>
            <option value="'Courier New', monospace">Courier New</option>
            <option value="Helvetica, sans-serif">Helvetica</option>
            <option value="Verdana, sans-serif">Verdana</option>
          </select>
        )}

        {allowedFormats.includes("color") && (
          <div className="flex items-center gap-1">
            <Palette size={16} className="text-gray-600" />
            <select
              onChange={(e) => applyColor(e.target.value)}
              disabled={!selectedText}
              className="text-sm border border-gray-300 rounded px-2 py-1 disabled:opacity-50 text-gray-700"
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

      {/* Text Input */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onSelect={handleSelectionChange}
        onMouseUp={handleSelectionChange}
        onKeyUp={handleSelectionChange}
        className="w-full border border-gray-300 rounded px-3 py-2 min-h-24 resize-vertical focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Enter text... Select text to format it"
      />

      {/* Preview */}
      <div className="border border-gray-200 rounded p-3 bg-gray-50">
        <div className="text-xs text-gray-500 mb-2">Preview:</div>
        <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: value }} />
      </div>
    </div>
  );
}
