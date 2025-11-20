import * as React from "react";
import { cn } from "./utils";

function PageCard({ className, ...props }) {
  return (
    <div
      className={cn(
        // Light mode
        "bg-white text-black border border-gray-300 shadow-md",

        // Dark mode
        "dark:bg-black dark:text-gray-200 dark:border-gray-700 dark:shadow-lg",

        "rounded-2xl p-10 w-full",
        "[&>*]:text-left",
        "prose max-w-none",
        "prose-h1:text-2xl prose-h1:font-bold",
        "prose-h2:text-xl prose-h2:font-semibold",
        "prose-h3:text-lg prose-h3:font-semibold",
        "prose-p:leading-relaxed",
        "prose-li:leading-relaxed",
        "prose-ul:space-y-1",
        "prose-strong:font-semibold",

        // Dark mode override
        "dark:prose-invert",

        className
      )}
      {...props}
    />
  );
}

function PageCardSection({ className, ...props }) {
  return <div className={cn("space-y-4 mt-6", className)} {...props} />;
}

function PageCardTitle({ className, ...props }) {
  return (
    <h2
      className={cn("text-xl font-semibold dark:text-white", className)}
      {...props}
    />
  );
}

function PageCardSubtitle({ className, ...props }) {
  return (
    <h3
      className={cn("text-lg font-semibold text-gray-700 dark:text-gray-200", className)}
      {...props}
    />
  );
}

function PageCardText({ className, ...props }) {
  return (
    <p
      className={cn("text-gray-700 dark:text-gray-300 leading-relaxed", className)}
      {...props}
    />
  );
}

function PageCardList({ className, ...props }) {
  return (
    <ul
      className={cn("list-disc ml-6 text-gray-700 dark:text-gray-300 space-y-1", className)}
      {...props}
    />
  );
}

export {
  PageCard,
  PageCardSection,
  PageCardTitle,
  PageCardSubtitle,
  PageCardText,
  PageCardList
};
