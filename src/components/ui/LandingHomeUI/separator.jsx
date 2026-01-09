import * as SeparatorPrimitive from "@radix-ui/react-separator";
import * as React from "react";
import { cn } from "../../../lib/utils";

/**
 * Separator Component
 * A thin line used to separate content sections (horizontal or vertical)
 * Uses Radix UI's Separator primitive internally
 */
const Separator = React.forwardRef(
  (
    { className, orientation = "horizontal", decorative = true, ...props },
    ref
  ) => (
    <SeparatorPrimitive.Root
      ref={ref} // Forward the ref to the underlying Radix separator
      decorative={decorative} // Marks separator as decorative for accessibility
      orientation={orientation} // Horizontal or vertical line
      className={cn(
        "shrink-0 bg-border", // Base styles: no shrinking, background color for the line
        orientation === "horizontal"
          ? "h-[1px] w-full" // Horizontal line: full width, 1px height
          : "h-full w-[1px]", // Vertical line: full height, 1px width
        className // Allow additional custom classes
      )}
      {...props} // Spread remaining props (like id, style, etc.)
    />
  )
);

// Set display name for React DevTools
Separator.displayName = SeparatorPrimitive.Root.displayName;

// Export the component
export { Separator };
