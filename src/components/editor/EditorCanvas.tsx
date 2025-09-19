/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prefer-const */
// @ts-nocheck
"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  DragStartEvent,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
  rectIntersection,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { createPortal } from "react-dom";
import { ComponentBlock, BlogPost } from "@/types";
import { DroppableArea } from "./DroppableArea";
import { SortableComponent } from "./SortableComponent";
import { ComponentRenderer } from "./ComponentRenderer";
import { ComponentToolbar } from "./ComponentToolbar";
import { InsertionDropZone } from "./InsertionDropZone";
import { DatePickerField } from "@/components/ui/DatePicker";
import { createComponent } from "@/lib/utils";
import { Calendar, Tag, Edit, FileText } from "lucide-react";

interface ContainerInfo {
  location: string;
  index?: number;
  parentIndex?: number;
  containerId?: string;
  childIndex?: number;
  column?: string;
}

interface EditorCanvasProps {
  components: ComponentBlock[];
  onComponentsChange: (components: ComponentBlock[]) => void;
  currentPost: BlogPost | null;
  onPostUpdate: (updates: Partial<BlogPost>) => void;
}

export function EditorCanvas({
  components,
  onComponentsChange,
  currentPost,
  onPostUpdate,
}: EditorCanvasProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draggedComponent, setDraggedComponent] = useState<ComponentBlock | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [currentTagInput, setCurrentTagInput] = useState("");

  const autoSave = () => {
    // Auto-save functionality would go here if needed
  };

  const handleTagInput = (value: string) => {
    setCurrentTagInput(value);
  };

  const handleTagKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && currentTagInput.trim()) {
      e.preventDefault();
      const newTag = currentTagInput.trim();
      if (currentPost && !currentPost.tags.includes(newTag)) {
        onPostUpdate({
          tags: [...currentPost.tags, newTag],
        });
      }
      setCurrentTagInput("");
      autoSave();
    }
  };

  const removeTag = (tagToRemove: string) => {
    if (currentPost) {
      onPostUpdate({
        tags: currentPost.tags.filter((tag) => tag !== tagToRemove),
      });
      autoSave();
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    console.log("Drag start:", event.active.id, event.active.data.current);
    setActiveId(event.active.id as string);

    // If dragging from toolbar
    if (event.active.data.current?.componentType) {
      const newComponent = createComponent(event.active.data.current.componentType);
      setDraggedComponent(newComponent);
    } else {
      // If dragging existing component
      const component = components.find((c) => c.id === event.active.id);
      setDraggedComponent(component || null);
    }
  };

  const parseContainerId = (containerId: string) => {
    if (containerId.startsWith("onecolumn-")) {
      return { componentType: "oneColumn", containerId: containerId };
    } else if (containerId.includes("-left-")) {
      return { componentType: "left", containerId: containerId };
    } else if (containerId.includes("-right-")) {
      return { componentType: "right", containerId: containerId };
    }
    return { componentType: null, containerId: containerId };
  };

  const findComponentAndContainer = (
    componentId: string
  ): { component: ComponentBlock | null; containerInfo: ContainerInfo } => {
    // Check if component is in main canvas
    const mainComponent = components.find((c) => c.id === componentId);
    if (mainComponent) {
      return {
        component: mainComponent,
        containerInfo: { location: "main", index: components.indexOf(mainComponent) },
      };
    }

    // Check if component is in containers
    for (let i = 0; i < components.length; i++) {
      const comp = components[i];

      if (comp.type === "oneColumn" && comp.content.children) {
        const childIndex = comp.content.children.findIndex(
          (child: ComponentBlock) => child.id === componentId
        );
        if (childIndex !== -1) {
          return {
            component: comp.content.children[childIndex],
            containerInfo: { location: "oneColumn", parentIndex: i, childIndex },
          };
        }
      }

      if (comp.type === "twoColumn") {
        // Check left column
        if (comp.content.leftColumn) {
          const leftIndex = comp.content.leftColumn.findIndex(
            (child: ComponentBlock) => child.id === componentId
          );
          if (leftIndex !== -1) {
            return {
              component: comp.content.leftColumn[leftIndex],
              containerInfo: { location: "twoColumn-left", parentIndex: i, childIndex: leftIndex },
            };
          }
        }

        // Check right column
        if (comp.content.rightColumn) {
          const rightIndex = comp.content.rightColumn.findIndex(
            (child: ComponentBlock) => child.id === componentId
          );
          if (rightIndex !== -1) {
            return {
              component: comp.content.rightColumn[rightIndex],
              containerInfo: {
                location: "twoColumn-right",
                parentIndex: i,
                childIndex: rightIndex,
              },
            };
          }
        }
      }
    }

    return {
      component: null,
      containerInfo: { location: "not-found" },
    };
  };

  const removeComponentFromContainer = (containerInfo: any): ComponentBlock[] => {
    const newComponents = [...components];

    if (containerInfo.location === "main") {
      newComponents.splice(containerInfo.index, 1);
    } else if (containerInfo.location === "oneColumn") {
      const container = newComponents[containerInfo.parentIndex];
      if (container.type === "oneColumn") {
        container.content.children.splice(containerInfo.childIndex, 1);
      }
    } else if (containerInfo.location === "twoColumn-left") {
      const container = newComponents[containerInfo.parentIndex];
      if (container.type === "twoColumn") {
        container.content.leftColumn.splice(containerInfo.childIndex, 1);
      }
    } else if (containerInfo.location === "twoColumn-right") {
      const container = newComponents[containerInfo.parentIndex];
      if (container.type === "twoColumn") {
        container.content.rightColumn.splice(containerInfo.childIndex, 1);
      }
    }

    return newComponents;
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveId(null);
      setDraggedComponent(null);
      return;
    }

    const overId = over.id as string;
    const activeId = active.id as string;

    // Adding new component from toolbar
    if (active.data.current?.componentType) {
      const newComponent = createComponent(active.data.current.componentType);

      // Check if dropping into an insertion zone
      if (overId.startsWith("insertion-")) {
        const insertIndex = parseInt(overId.split("-")[1]);
        const newComponents = [...components];
        newComponents.splice(insertIndex, 0, newComponent);
        onComponentsChange(newComponents);
      }
      // Check if dropping into main canvas (at the end)
      else if (overId === "canvas-droppable") {
        onComponentsChange([...components, newComponent]);
      }
      // Check if dropping into a container
      else if (overId.startsWith("onecolumn-") || overId.startsWith("twocolumn-")) {
        handleNestedDrop(overId, newComponent);
      }
    }
    // Reordering existing components
    else if (over.id !== active.id && !active.data.current?.componentType) {
      // Check if we're moving a component from within a container
      const { component: draggedComponent, containerInfo: sourceContainer } =
        findComponentAndContainer(activeId);

      if (draggedComponent && sourceContainer) {
        // Component found - handle movement from any location
        let newComponents = removeComponentFromContainer(sourceContainer);

        if (overId === "canvas-droppable") {
          // Moving to main canvas
          newComponents.push(draggedComponent);
          onComponentsChange(newComponents);
        } else if (overId.startsWith("insertion-")) {
          // Moving to insertion zone
          const insertIndex = parseInt(overId.split("-")[1]);
          newComponents.splice(insertIndex, 0, draggedComponent);
          onComponentsChange(newComponents);
        } else if (overId.startsWith("onecolumn-") || overId.startsWith("twocolumn-")) {
          // Moving to a container
          const targetComponentId = overId.includes("twocolumn-left-")
            ? overId.replace("twocolumn-left-", "")
            : overId.includes("twocolumn-right-")
            ? overId.replace("twocolumn-right-", "")
            : overId.replace("onecolumn-", "");

          let componentUpdated = false;
          for (let i = 0; i < newComponents.length; i++) {
            if (newComponents[i].id === targetComponentId) {
              if (newComponents[i].type === "oneColumn" && overId.startsWith("onecolumn-")) {
                newComponents[i] = {
                  ...newComponents[i],
                  content: {
                    ...newComponents[i].content,
                    children: [...(newComponents[i].content.children || []), draggedComponent],
                  },
                };
                componentUpdated = true;
                break;
              } else if (newComponents[i].type === "twoColumn") {
                if (overId.includes("-left-")) {
                  newComponents[i] = {
                    ...newComponents[i],
                    content: {
                      ...newComponents[i].content,
                      leftColumn: [
                        ...(newComponents[i].content.leftColumn || []),
                        draggedComponent,
                      ],
                      rightColumn: newComponents[i].content.rightColumn || [],
                    },
                  };
                  componentUpdated = true;
                  break;
                } else if (overId.includes("-right-")) {
                  newComponents[i] = {
                    ...newComponents[i],
                    content: {
                      ...newComponents[i].content,
                      leftColumn: newComponents[i].content.leftColumn || [],
                      rightColumn: [
                        ...(newComponents[i].content.rightColumn || []),
                        draggedComponent,
                      ],
                    },
                  };
                  componentUpdated = true;
                  break;
                }
              }
            }
          }

          if (componentUpdated) {
            onComponentsChange(newComponents);
          }
        } else {
          // Direct component-to-component reordering (for main canvas components)
          if (sourceContainer.location === "main") {
            const oldIndex = components.findIndex((c) => c.id === active.id);
            const newIndex = components.findIndex((c) => c.id === over.id);

            if (oldIndex !== -1 && newIndex !== -1) {
              onComponentsChange(arrayMove(components, oldIndex, newIndex));
            }
          } else {
            // Component from container dropped on a main canvas component
            // Treat this as dropping before the target component
            const targetIndex = components.findIndex((c) => c.id === over.id);
            if (targetIndex !== -1) {
              newComponents.splice(targetIndex, 0, draggedComponent);
              onComponentsChange(newComponents);
            }
          }
        }
      }
    }

    setActiveId(null);
    setDraggedComponent(null);
    setDragOverId(null);
  };

  const handleNestedDrop = (containerId: string, newComponent: ComponentBlock) => {
    const updatedComponents = [...components];
    let componentUpdated = false;

    // Extract the component ID from the container ID
    let targetComponentId = "";

    if (containerId.startsWith("onecolumn-")) {
      targetComponentId = containerId.replace("onecolumn-", "");
    } else if (containerId.includes("twocolumn-left-")) {
      targetComponentId = containerId.replace("twocolumn-left-", "");
    } else if (containerId.includes("twocolumn-right-")) {
      targetComponentId = containerId.replace("twocolumn-right-", "");
    }

    // Find the specific container by component ID
    for (let i = 0; i < updatedComponents.length; i++) {
      if (updatedComponents[i].id === targetComponentId) {
        if (updatedComponents[i].type === "oneColumn" && containerId.startsWith("onecolumn-")) {
          updatedComponents[i] = {
            ...updatedComponents[i],
            content: {
              ...updatedComponents[i].content,
              children: [...(updatedComponents[i].content.children || []), newComponent],
            },
          };
          componentUpdated = true;
          break;
        } else if (updatedComponents[i].type === "twoColumn") {
          if (containerId.includes("-left-")) {
            updatedComponents[i] = {
              ...updatedComponents[i],
              content: {
                ...updatedComponents[i].content,
                leftColumn: [...(updatedComponents[i].content.leftColumn || []), newComponent],
                rightColumn: updatedComponents[i].content.rightColumn || [],
              },
            };
            componentUpdated = true;
            break;
          } else if (containerId.includes("-right-")) {
            updatedComponents[i] = {
              ...updatedComponents[i],
              content: {
                ...updatedComponents[i].content,
                leftColumn: updatedComponents[i].content.leftColumn || [],
                rightColumn: [...(updatedComponents[i].content.rightColumn || []), newComponent],
              },
            };
            componentUpdated = true;
            break;
          }
        }
      }
    }

    if (componentUpdated) {
      onComponentsChange(updatedComponents);
    }
  };

  const updateComponent = (id: string, updates: Partial<ComponentBlock>) => {
    onComponentsChange(components.map((comp) => (comp.id === id ? { ...comp, ...updates } : comp)));
  };

  const deleteComponent = (id: string) => {
    onComponentsChange(components.filter((comp) => comp.id !== id));
  };

  const duplicateComponent = (id: string) => {
    const componentToDuplicate = components.find((comp) => comp.id === id);
    if (componentToDuplicate) {
      const newComponent = createComponent(componentToDuplicate.type);
      // Copy content from the original component
      newComponent.content = JSON.parse(JSON.stringify(componentToDuplicate.content));
      // Find the index of the original component and insert the duplicate right after it
      const originalIndex = components.findIndex((comp) => comp.id === id);
      const newComponents = [...components];
      newComponents.splice(originalIndex + 1, 0, newComponent);
      onComponentsChange(newComponents);
    }
  };

  // Custom collision detection that prioritizes insertion zones for new components
  // but allows container drops for existing components
  const customCollisionDetection = (args: any) => {
    const { active } = args;

    // If dragging from toolbar (new component), prioritize insertion zones
    if (active.data.current?.componentType) {
      const insertionZoneCollisions = rectIntersection({
        ...args,
        droppableContainers: args.droppableContainers.filter((container: any) =>
          container.id.startsWith("insertion-")
        ),
      });

      if (insertionZoneCollisions.length > 0) {
        return insertionZoneCollisions;
      }
    }

    // For existing components or when no insertion zones, use normal collision detection
    return closestCorners(args);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={customCollisionDetection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={(event) => {
        setDragOverId((event.over?.id as string) || null);
      }}
    >
      <div className="flex h-full bg-white">
        {/* Component Toolbar */}
        <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
          {/* Post Metadata */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Post Details</h3>

            {/* Title */}
            <div className="mb-4">
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <Edit className="w-4 h-4 mr-2" />
                Title
              </label>
              <input
                type="text"
                value={currentPost?.title || ""}
                onChange={(e) => onPostUpdate({ title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter post title..."
              />
            </div>

            {/* Excerpt */}
            <div className="mb-4">
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <FileText className="w-4 h-4 mr-2" />
                Excerpt
              </label>
              <textarea
                value={currentPost?.excerpt || ""}
                onChange={(e) => onPostUpdate({ excerpt: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
                placeholder="Brief description..."
              />
            </div>

            {/* Date */}
            <div className="mb-4">
              <DatePickerField
                label="Date"
                value={currentPost?.date || new Date().toISOString()}
                onChange={(date) => onPostUpdate({ date: new Date(date).toISOString() })}
              />
            </div>

            {/* Tags */}
            <div className="mb-4">
              <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                <Tag className="w-4 h-4 mr-2" />
                Tags
              </label>
              <div className="space-y-2">
                {currentPost?.tags && currentPost.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {currentPost.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {tag}
                        <button
                          onClick={() => removeTag(tag)}
                          className="ml-1 hover:text-blue-600 text-blue-700"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                <input
                  type="text"
                  value={currentTagInput}
                  onChange={(e) => handleTagInput(e.target.value)}
                  onKeyPress={handleTagKeyPress}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Add tags (press Enter or comma)"
                />
              </div>
            </div>
          </div>

          {/* Thumbnail Upload */}
          <div className="mb-4">
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <FileText className="w-4 h-4 mr-2" />
              Thumbnail
            </label>

            {currentPost?.thumbnail ? (
              <div className="mb-2">
                <img
                  src={currentPost.thumbnail}
                  alt="thumbnail preview"
                  className="w-full h-36 object-cover rounded-md border"
                />
              </div>
            ) : null}

            <div className="flex items-center gap-2 flex-wrap">
              <div>
                <input
                  id="thumbnail-file"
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
                      if (data && data.dataUrl) {
                        onPostUpdate({ thumbnail: data.dataUrl });
                      } else {
                        onPostUpdate({ thumbnail: undefined });
                      }
                    } catch (err) {
                      console.error("Thumbnail upload failed", err);
                    }
                  }}
                  className="hidden"
                />
                <label
                  htmlFor="thumbnail-file"
                  className="inline-flex items-center px-3 py-2 text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 cursor-pointer shadow-sm"
                >
                  Choose File
                </label>
              </div>
              {currentPost?.thumbnail && (
                <button
                  type="button"
                  onClick={() => onPostUpdate({ thumbnail: undefined })}
                  className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-gray-800"
                  aria-label="Remove thumbnail"
                  title="Remove thumbnail"
                >
                  ×
                </button>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Upload an image file; the editor stores it as a preview and the built export will
              include the image. If no thumbnail is provided, a default image will be used.
            </p>
          </div>

          <h3 className="text-lg font-semibold mb-4 text-gray-900">Components</h3>
          <ComponentToolbar />
        </div>

        {/* Main Canvas */}
        <div className="flex-1 bg-gray-50 p-6 overflow-auto">
          <DroppableArea id="canvas-droppable">
            <div className="min-h-96 bg-white rounded-lg shadow-sm border p-6">
              <div className="space-y-4">
                {components.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <div className="text-lg mb-2">Your blog post canvas is empty</div>
                    <div className="text-sm">
                      Drag components from the toolbar to start building
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Insertion zone before first component */}
                    <InsertionDropZone
                      id="insertion-0"
                      index={0}
                      isActive={dragOverId === "insertion-0" && !!activeId}
                    />

                    {components.map((component, index) => (
                      <div key={component.id}>
                        <SortableComponent
                          component={component}
                          onUpdate={(id: string, content: any) => updateComponent(id, { content })}
                          onDelete={(id: string) => deleteComponent(id)}
                          onDuplicate={(id: string) => duplicateComponent(id)}
                        />

                        {/* Insertion zone after each component */}
                        <InsertionDropZone
                          id={`insertion-${index + 1}`}
                          index={index + 1}
                          isActive={dragOverId === `insertion-${index + 1}` && !!activeId}
                        />
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          </DroppableArea>
        </div>
      </div>

      {typeof window !== "undefined" &&
        createPortal(
          <DragOverlay>
            {activeId && draggedComponent ? (
              <div className="bg-white rounded-lg shadow-2xl border-2 border-blue-300 p-4 opacity-90 transform rotate-2 scale-105 min-w-[200px] w-auto">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-xs font-medium text-blue-700 uppercase tracking-wide">
                    {draggedComponent.type} component
                  </span>
                </div>
                <div className="text-sm text-gray-600 border-t pt-2">
                  <ComponentRenderer
                    component={draggedComponent}
                    isEditing={false}
                    onUpdate={() => {}}
                  />
                </div>
              </div>
            ) : null}
          </DragOverlay>,
          document.body
        )}
    </DndContext>
  );
}
