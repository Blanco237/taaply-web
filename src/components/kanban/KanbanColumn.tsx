"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { PlusOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { Task, Status } from "@/types";
import { TaskCard } from "@/components/tasks/TaskCard";
import { statusConfig } from "@/utils/constants";

interface KanbanColumnProps {
  status: Status;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onAddTask: (status: Status) => void;
}

export function KanbanColumn({
  status,
  tasks,
  onTaskClick,
  onAddTask,
}: KanbanColumnProps) {
  const config = statusConfig[status];
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div className="flex flex-col h-full min-w-[280px] max-w-[320px] w-full">
      {/* Column Header */}
      <div
        className="flex items-center justify-between px-3 py-2.5 rounded-xl mb-3"
        style={{ backgroundColor: config.bgColor }}
      >
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: config.color }}
          />
          <span className="font-medium text-gray-700 text-sm">
            {config.label}
          </span>
          <span className="text-xs text-gray-400 bg-white/60 px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
        <Button
          type="text"
          size="small"
          icon={<PlusOutlined />}
          onClick={() => onAddTask(status)}
          className="text-gray-500 hover:text-gray-700"
        />
      </div>

      {/* Tasks Container */}
      <div
        ref={setNodeRef}
        className={`
          flex-1 overflow-y-auto rounded-xl p-2 min-h-[200px]
          transition-colors duration-200
          ${
            isOver
              ? "bg-blue-50 border-2 border-dashed border-blue-200"
              : "bg-gray-50/50"
          }
        `}
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-2">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onClick={() => onTaskClick(task)}
              />
            ))}
          </div>
        </SortableContext>

        {tasks.length === 0 && !isOver && (
          <div className="flex items-center justify-center h-full text-gray-400 text-sm">
            No tasks
          </div>
        )}
      </div>
    </div>
  );
}
