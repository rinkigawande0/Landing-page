import * as React from "react";
import { cn } from "../../../lib/utils";

/**
 * Card Component
 * Wrapper component for the card. Provides border, background, shadow, and rounded corners.
 */
const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border bg-card text-card-foreground shadow", // Base styles
      className // Allow custom classes to override
    )}
    {...props} // Spread other props like onClick, id, etc.
  />
));
Card.displayName = "Card";

/**
 * CardHeader Component
 * Used for the header section of the card (usually contains title, subtitle, or avatar)
 */
const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex flex-col space-y-1.5 p-6", // Vertical layout with spacing
      className
    )}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

/**
 * CardTitle Component
 * Used for the main title of the card
 */
const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "font-semibold leading-none tracking-tight", // Bold, tight letter spacing
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

/**
 * CardDescription Component
 * Used for description or subtitle text
 */
const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-sm text-muted-foreground", // Smaller, muted text
      className
    )}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

/**
 * CardContent Component
 * Main content area of the card
 */
const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "p-6 pt-0", // Padding for content, but top padding removed for spacing from header
      className
    )}
    {...props}
  />
));
CardContent.displayName = "CardContent";

/**
 * CardFooter Component
 * Footer area for actions, buttons, or extra info
 */
const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center p-6 pt-0", // Flex container for footer elements
      className
    )}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

// Exporting all components
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
};
