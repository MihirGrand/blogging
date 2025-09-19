import React from "react";
import { cn } from "@/lib/utils/cn";
import { X } from "lucide-react";
import { Button } from "./Button";

interface DialogContentProps {
  className?: string;
  children: React.ReactNode;
  title?: string;
  onClose?: () => void;
  isOpen?: boolean;
}

const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, children, title, onClose, isOpen = true, ...props }, ref) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm animate-in fade-in-0"
          onClick={onClose}
        />

        {/* Modal */}
        <div
          ref={ref}
          className={cn(
            "relative z-50 grid gap-4 border border-gray-200 bg-white p-6 shadow-xl animate-in fade-in-0 zoom-in-95 sm:rounded-lg text-gray-900",
            className
          )}
          {...props}
        >
          {title && (
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
              {onClose && (
                <Button
                  variant="ghost"
                  size="icon"
                  onPress={onClose}
                  className="h-6 w-6 text-gray-500 hover:text-gray-700"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}
          <div className="text-gray-900">{children}</div>
        </div>
      </div>
    );
  }
);
DialogContent.displayName = "DialogContent";

export { DialogContent };
