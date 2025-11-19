// Utility function to concatenate class names conditionally.

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export { cn };
