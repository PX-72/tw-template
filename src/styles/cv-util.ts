import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// clsx handles conditional class construction
// tailwind-merge resolves Tailwind conflicts

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
