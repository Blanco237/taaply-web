import { Priority, Status } from "@/types";

// Pastel Color Palette
export const colors = {
  // Primary pastel shades
  primary: {
    50: "#f0f7ff",
    100: "#e0efff",
    200: "#b9ddff",
    300: "#7cc4fd",
    400: "#36a7f9",
    500: "#0c8cea",
    600: "#006fc8",
    700: "#0158a2",
    800: "#064b85",
    900: "#0b406e",
  },
  // Soft pastel backgrounds
  pastel: {
    pink: "#fce4ec",
    purple: "#f3e5f5",
    blue: "#e3f2fd",
    cyan: "#e0f7fa",
    teal: "#e0f2f1",
    green: "#e8f5e9",
    lime: "#f1f8e9",
    yellow: "#fffde7",
    orange: "#fff3e0",
    red: "#ffebee",
  },
  // Status colors (pastel variants)
  status: {
    pending: "#fff8e1",
    inProgress: "#e3f2fd",
    blocked: "#ffebee",
    completed: "#e8f5e9",
  },
  // Priority colors (pastel variants)
  priority: {
    low: "#e8f5e9",
    medium: "#fff8e1",
    high: "#fff3e0",
    urgent: "#ffebee",
  },
};

// Priority configuration
export const priorityConfig: Record<
  Priority,
  { label: string; color: string; bgColor: string }
> = {
  [Priority.LOW]: {
    label: "Low",
    color: "#4caf50",
    bgColor: colors.priority.low,
  },
  [Priority.MEDIUM]: {
    label: "Medium",
    color: "#ff9800",
    bgColor: colors.priority.medium,
  },
  [Priority.HIGH]: {
    label: "High",
    color: "#ff5722",
    bgColor: colors.priority.high,
  },
  [Priority.URGENT]: {
    label: "Urgent",
    color: "#f44336",
    bgColor: colors.priority.urgent,
  },
};

// Status configuration
export const statusConfig: Record<
  Status,
  { label: string; color: string; bgColor: string }
> = {
  [Status.PENDING]: {
    label: "Pending",
    color: "#ffa726",
    bgColor: colors.status.pending,
  },
  [Status.IN_PROGRESS]: {
    label: "In Progress",
    color: "#42a5f5",
    bgColor: colors.status.inProgress,
  },
  [Status.BLOCKED]: {
    label: "Blocked",
    color: "#ef5350",
    bgColor: colors.status.blocked,
  },
  [Status.COMPLETED]: {
    label: "Completed",
    color: "#66bb6a",
    bgColor: colors.status.completed,
  },
};

// Kanban column order
export const kanbanColumns: Status[] = [
  Status.PENDING,
  Status.IN_PROGRESS,
  Status.BLOCKED,
  Status.COMPLETED,
];

// Default category colors (pastel)
export const categoryColors = [
  "#ffcdd2", // pink
  "#e1bee7", // purple
  "#c5cae9", // indigo
  "#bbdefb", // blue
  "#b2ebf2", // cyan
  "#c8e6c9", // green
  "#dcedc8", // light green
  "#fff9c4", // yellow
  "#ffe0b2", // orange
  "#d7ccc8", // brown
];
