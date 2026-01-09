import { cva } from "class-variance-authority";
import * as React from "react";
import { cn } from "../../../lib/utils";

// Badge variants using cva
const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground",
        highlight: "bg-yellow-400 text-black font-bold px-3 py-1 rounded-full shadow-md hover:bg-yellow-500 transition-colors",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

// Badge component
const Badge = ({ className, variant, ...props }) => {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
};

// Exporting as default object
export  { Badge, badgeVariants };

