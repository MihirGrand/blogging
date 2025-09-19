"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";

interface DroppableAreaProps {
  id: string;
  children: React.ReactNode;
  isEmpty?: boolean;
}

export function DroppableArea({ id, children, isEmpty = false }: DroppableAreaProps) {
  const { isOver, setNodeRef } = useDroppable({
    id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`
        relative transition-all duration-200 rounded-lg
        ${isEmpty ? "min-h-96 border-2 border-dashed border-gray-300 bg-gray-50 p-4" : "min-h-8"}
        ${isOver ? "bg-blue-50" : ""}
      `}
    >
      {isOver && (
        <div className="absolute inset-0 bg-blue-100 bg-opacity-75 rounded-lg border-2 border-blue-400 border-dashed flex items-center justify-center z-10">
          <div className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm font-medium shadow-lg">
            📦 Drop component here
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
