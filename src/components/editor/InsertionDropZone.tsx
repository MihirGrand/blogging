/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";

interface InsertionDropZoneProps {
  id: string;
  index: number;
  isActive: boolean;
}

export function InsertionDropZone({ id, index, isActive }: InsertionDropZoneProps) {
  const { isOver, setNodeRef } = useDroppable({
    id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`
        relative transition-all duration-200 
        ${isActive || isOver ? "h-12 py-3" : "h-4"}
      `}
      style={{
        minHeight: isActive || isOver ? "48px" : "16px",
        margin: "8px 0",
        zIndex: 10, // Ensure insertion zones are above other elements
      }}
    >
      {(isActive || isOver) && (
        <div className="h-1 bg-blue-500 rounded-full shadow-lg animate-pulse mx-4">
          <div className="flex items-center justify-center">
            <div className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full -mt-4 shadow-md whitespace-nowrap">
              Drop here
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
