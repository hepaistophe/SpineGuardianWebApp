import type { StretchCategoryId } from "@/types";

/** public/stretches/{category}/{filename} → /stretches/{category}/{filename} */
export function stretchStepImage(category: StretchCategoryId, filename: string): string {
  return `/stretches/${category}/${filename}`;
}
