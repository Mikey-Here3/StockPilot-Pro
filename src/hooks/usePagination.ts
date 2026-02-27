import { useMemo } from "react";

interface UsePaginationProps {
  currentPage: number;
  totalPages: number;
  siblingCount?: number;
}

export function usePagination({
  currentPage,
  totalPages,
  siblingCount = 1,
}: UsePaginationProps): (number | "ellipsis")[] {
  return useMemo(() => {
    const totalNumbers = siblingCount * 2 + 5;

    if (totalNumbers >= totalPages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSibling = Math.max(currentPage - siblingCount, 1);
    const rightSibling = Math.min(currentPage + siblingCount, totalPages);

    const showLeftEllipsis = leftSibling > 2;
    const showRightEllipsis = rightSibling < totalPages - 1;

    if (!showLeftEllipsis && showRightEllipsis) {
      const leftRange = 3 + 2 * siblingCount;
      const items: (number | "ellipsis")[] = Array.from(
        { length: leftRange },
        (_, i) => i + 1
      );
      items.push("ellipsis", totalPages);
      return items;
    }

    if (showLeftEllipsis && !showRightEllipsis) {
      const rightRange = 3 + 2 * siblingCount;
      const items: (number | "ellipsis")[] = [1, "ellipsis"];
      for (let i = totalPages - rightRange + 1; i <= totalPages; i++) {
        items.push(i);
      }
      return items;
    }

    const items: (number | "ellipsis")[] = [1, "ellipsis"];
    for (let i = leftSibling; i <= rightSibling; i++) {
      items.push(i);
    }
    items.push("ellipsis", totalPages);
    return items;
  }, [currentPage, totalPages, siblingCount]);
}