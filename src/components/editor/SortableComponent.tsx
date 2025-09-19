/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { ComponentBlock } from "@/types";
import { ComponentRenderer } from "@/components/editor/ComponentRenderer";
import { Move, Copy, Trash2, Edit } from "lucide-react";

interface SortableComponentProps {
  component: ComponentBlock;
  onUpdate: (id: string, content: ComponentBlock["content"]) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}

export function SortableComponent({
  component,
  onUpdate,
  onDelete,
  onDuplicate,
}: SortableComponentProps) {
  const [isEditing, setIsEditing] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef: setSortableNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: component.id,
  });

  const { isOver, setNodeRef: setDroppableNodeRef } = useDroppable({
    id: component.id,
  });

  // Combine both refs
  const setNodeRef = (node: HTMLElement | null) => {
    setSortableNodeRef(node);
    setDroppableNodeRef(node);
  };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleUpdate = (updatedContent: ComponentBlock["content"]) => {
    onUpdate(component.id, updatedContent);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        relative group mb-4 p-4 border border-gray-200 rounded-lg bg-white
        hover:border-gray-300 transition-colors duration-200
        ${isDragging ? "opacity-50" : ""}
        ${isEditing ? "ring-2 ring-blue-500" : ""}
        ${isOver ? "ring-2 ring-blue-400 ring-opacity-50 bg-blue-50 border-blue-200" : ""}
      `}
    >
      {/* Component Controls */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-1 bg-white rounded-md shadow-md border border-gray-200 p-1">
        <button
          {...attributes}
          {...listeners}
          className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded cursor-grab"
          title="Drag to reorder"
        >
          <Move size={14} />
        </button>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
          title="Edit component"
        >
          <Edit size={14} />
        </button>
        <button
          onClick={() => onDuplicate(component.id)}
          className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
          title="Duplicate component"
        >
          <Copy size={14} />
        </button>
        <button
          onClick={() => onDelete(component.id)}
          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
          title="Delete component"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {/* Component Content */}
      <ComponentRenderer component={component} isEditing={isEditing} onUpdate={handleUpdate} />
    </div>
  );
}
