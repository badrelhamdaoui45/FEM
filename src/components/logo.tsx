import * as React from "react"
import { cn } from "@/lib/utils"

export function Logo({ className }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 25"
      className={cn("fill-current", className)}
      aria-label="FEM Logo"
    >
      <text
        x="0"
        y="20"
        fontFamily="'Belleza', 'sans-serif'"
        fontSize="24"
        className="text-primary"
      >
        FEM
      </text>
      <text
        x="48"
        y="20"
        fontFamily="'Alegreya', 'serif'"
        fontSize="16"
        className="text-foreground"
      >
        Support
      </text>
    </svg>
  );
}
