/* eslint-disable jsx-a11y/alt-text */
"use client";

import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { ComponentType } from "@/types";
import { Columns, Type, AlignLeft, Image, Table, Code, Layout, Minus, List } from "lucide-react";

interface DraggableComponentProps {
  type: ComponentType;
  icon: React.ReactNode;
  label: string;
}

function DraggableComponent({ type, icon, label }: DraggableComponentProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `toolbar-${type}`,
    data: {
      componentType: type,
    },
  });

  const dragStyle = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        userSelect: "none" as const,
        WebkitUserSelect: "none" as const,
        MozUserSelect: "none" as const,
        msUserSelect: "none" as const,
      }
    : {
        userSelect: "none" as const,
        WebkitUserSelect: "none" as const,
        MozUserSelect: "none" as const,
        msUserSelect: "none" as const,
      };

  return (
    <div
      ref={setNodeRef}
      style={dragStyle}
      {...listeners}
      {...attributes}
      className={`
        aspect-square p-4 border border-gray-300 rounded-lg cursor-grab hover:bg-gray-100 
        transition-all duration-200 bg-white group flex flex-col items-center justify-center
        ${
          isDragging
            ? "opacity-50 shadow-xl cursor-grabbing scale-105 rotate-2"
            : "hover:shadow-md hover:scale-105"
        }
      `}
    >
      <div className="text-gray-600 group-hover:text-blue-600 transition-colors mb-2">{icon}</div>
      <span className="font-medium text-sm text-gray-800 group-hover:text-blue-800 text-center">
        {label}
      </span>
    </div>
  );
}

export function ComponentToolbar() {
  const components: DraggableComponentProps[] = [
    {
      type: "oneColumn",
      icon: <Layout size={20} />,
      label: "One Column",
    },
    {
      type: "twoColumn",
      icon: <Columns size={20} />,
      label: "Two Column",
    },
    {
      type: "title",
      icon: <Type size={20} />,
      label: "Title",
    },
    {
      type: "paragraph",
      icon: <AlignLeft size={20} />,
      label: "Paragraph",
    },
    {
      type: "image",
      icon: <Image size={20} />,
      label: "Image",
    },
    {
      type: "table",
      icon: <Table size={20} />,
      label: "Table",
    },
    {
      type: "htmlCode",
      icon: <Code size={20} />,
      label: "HTML Code",
    },
    {
      type: "separator",
      icon: <Minus size={20} />,
      label: "Separator",
    },
    {
      type: "bulletList",
      icon: <List size={20} />,
      label: "Bullet List",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {components.map((component) => (
        <DraggableComponent
          key={component.type}
          type={component.type}
          icon={component.icon}
          label={component.label}
        />
      ))}
    </div>
  );
}
