"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CalendarOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { Task } from "@/types";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { CategoryBadge } from "@/components/ui/CategoryBadge";

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
  isDraggable?: boolean;
}

export function TaskCard({ task, onClick, isDraggable = true }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    disabled: !isDraggable,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className={`
        bg-white rounded-xl p-4 shadow-sm border border-gray-100
        hover:shadow-md hover:border-gray-200
        transition-all duration-200 cursor-pointer
        ${isDragging ? "rotate-2 scale-105" : ""}
      `}
    >
      {/* Title */}
      <h4 className="text-sm font-medium text-gray-800 mb-2 line-clamp-2">
        {task.title}
      </h4>

      {/* Description preview */}
      {task.description && (
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Badges row */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <PriorityBadge priority={task.priority} size="small" />
        {task.category && (
          <CategoryBadge category={task.category} size="small" />
        )}
      </div>

      {/* Due date */}
      {task.dueDate && (
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <CalendarOutlined className="text-[10px]" />
          <span>{dayjs(task.dueDate).format("MMM D, YYYY")}</span>
        </div>
      )}
    </div>
  );
}
