"use client";

import { Tag } from "antd";
import { Status } from "@/types";
import { statusConfig } from "@/utils/constants";

interface StatusBadgeProps {
  status: Status;
  size?: "small" | "default";
}

export function StatusBadge({ status, size = "default" }: StatusBadgeProps) {
  const config = statusConfig[status];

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
