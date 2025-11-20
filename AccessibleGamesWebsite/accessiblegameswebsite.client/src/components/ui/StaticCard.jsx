import * as React from "react";
import { cn } from "./utils";

export function StaticCard({ className = "", ...props }) {
  return (
    <div
      className={cn(
        "bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100",
        "rounded-xl border border-gray-300 dark:border-gray-700",
        "p-8 shadow-sm",
        className
      )}
      {...props}
    />
  );
}
