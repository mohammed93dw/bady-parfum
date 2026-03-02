import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateImagePath(nameKey: string): string {
  // nameKey is expected to be like 'products.red-tobacco.name'
  const keyParts = nameKey.split('.');
  if (keyParts.length > 2 && keyParts[0] === 'products' && keyParts[2] === 'name') {
    const imageName = keyParts[1]; // e.g., 'red-tobacco'
    return `/images/${imageName}.jpg`;
  }
  // Fallback for simple names or unexpected formats
  const fallbackName = nameKey.toLowerCase().replace(/\s+/g, '-');
  return `/images/${fallbackName}.jpg`;
}
