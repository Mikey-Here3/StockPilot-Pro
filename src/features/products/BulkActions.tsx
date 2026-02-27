"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, X, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useProductStore } from "@/store/useProductStore";
import { useActivityStore } from "@/store/useActivityStore";

interface BulkActionsProps {
  selectedIds: Set<string>;
  onClearSelection: () => void;
}

export function BulkActions({ selectedIds, onClearSelection }: BulkActionsProps) {
  const { deleteProduct, products } = useProductStore();
  const { addEntry } = useActivityStore();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const count = selectedIds.size;

  const handleBulkDelete = () => {
    const selectedProducts = products.filter((p) => selectedIds.has(p.id));

    selectedProducts.forEach((product) => {
      deleteProduct(product.id);
      addEntry(
        "product_deleted",
        `Deleted "${product.name}" (bulk action)`,
        product.id,
        product.name
      );
    });

    setShowDeleteConfirm(false);
    onClearSelection();
  };

  return (
    <>
      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
          >
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.1] 
                            bg-surface-900/95 backdrop-blur-xl px-5 py-3 shadow-2xl">
              <span className="text-sm text-surface-300">
                <span className="font-bold text-white">{count}</span>{" "}
                {count === 1 ? "product" : "products"} selected
              </span>

              <div className="h-5 w-px bg-white/[0.1]" />

              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShowDeleteConfirm(true)}
                className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
              >
                <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                Delete
              </Button>

              <Button
                size="sm"
                variant="ghost"
                onClick={onClearSelection}
                className="text-surface-400"
              >
                <X className="mr-1.5 h-3.5 w-3.5" />
                Clear
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirmation dialog */}
      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <DialogContent className="bg-surface-900 border-white/[0.08] text-white sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-red-500/10 p-3">
                <AlertTriangle className="h-6 w-6 text-red-400" />
              </div>
              <div>
                <DialogTitle>Confirm Bulk Delete</DialogTitle>
                <DialogDescription className="text-surface-400 mt-1">
                  This will permanently delete {count}{" "}
                  {count === 1 ? "product" : "products"}. This action cannot be undone.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="max-h-40 overflow-y-auto rounded-lg bg-white/[0.02] border border-white/[0.05] p-3 mt-4">
            {products
              .filter((p) => selectedIds.has(p.id))
              .map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between py-1.5 text-sm"
                >
                  <span className="text-surface-300 truncate">{product.name}</span>
                  <span className="text-xs text-surface-500 ml-2 shrink-0">
                    {product.sku}
                  </span>
                </div>
              ))}
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="ghost"
              onClick={() => setShowDeleteConfirm(false)}
              className="text-surface-400"
            >
              Cancel
            </Button>
            <Button
              onClick={handleBulkDelete}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete {count} {count === 1 ? "Product" : "Products"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}