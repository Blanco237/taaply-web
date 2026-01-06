"use client";

import { Tag } from "antd";
import { Priority } from "@/types";
import { priorityConfig } from "@/utils/constants";

interface PriorityBadgeProps {
  priority: Priority;
  size?: "small" | "default";
}

export function PriorityBadge({
  priority,
  size = "default",
}: PriorityBadgeProps) {
  const config = priorityConfig[priority];

  return (
    <Tag
      style={{
        backgroundColor: config.bgColor,
        color: config.color,
        border: "none",
        borderRadius: size === "small" ? "4px" : "6px",
        fontSize: size === "small" ? "11px" : "12px",
        fontWeight: 500,
        padding: size === "small" ? "0 6px" : "2px 8px",
      }}
    >
      {config.label}
    </Tag>
  );
}
