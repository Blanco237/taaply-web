"use client";

import { Tag } from "antd";
import { Category } from "@/types";

interface CategoryBadgeProps {
  category: Category;
  size?: "small" | "default";
}

export function CategoryBadge({
  category,
  size = "default",
}: CategoryBadgeProps) {
  return (
    <Tag
      style={{
        backgroundColor: category.color,
        color: "#555",
        border: "none",
        borderRadius: size === "small" ? "4px" : "6px",
        fontSize: size === "small" ? "11px" : "12px",
        fontWeight: 500,
        padding: size === "small" ? "0 6px" : "2px 8px",
      }}
    >
      {category.name}
    </Tag>
  );
}
