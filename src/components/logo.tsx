import * as React from "react"
import { cn } from "@/lib/utils"
import { HandHeart } from "lucide-react"

export function Logo({ className }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-center gap-2", className)} aria-label="FEM Logo">
      <HandHeart className="h-full w-auto text-primary" />
      <span
        style={{ fontFamily: "'Belleza', 'sans-serif'"}}
        className="text-2xl text-primary"
      >
        FEM
      </span>
    </div>
  );
}
