"use client";

import { useState, useMemo } from "react";
import { Button, Segmented, Spin } from "antd";
import { LeftOutlined, RightOutlined, PlusOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import weekOfYear from "dayjs/plugin/weekOfYear";
import { Task, Status } from "@/types";
import { useTasks } from "@/hooks/useTasks";
import { TaskModal } from "@/components/modals/TaskModal";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { statusConfig } from "@/utils/constants";

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
dayjs.extend(weekOfYear);

type ViewMode = "day" | "week" | "month";

interface CalendarCellProps {
  date: dayjs.Dayjs;
  tasks: Task[];
  isCurrentMonth: boolean;
  isToday: boolean;
  onTaskClick: (task: Task) => void;
  onAddTask: (date: dayjs.Dayjs) => void;
}

function CalendarCell({
  date,
  tasks,
  isCurrentMonth,
  isToday,
  onTaskClick,
  onAddTask,
}: CalendarCellProps) {
  return (
    <div
      className={`
        min-h-[120px] border-r border-b border-gray-100 p-2
        ${isCurrentMonth ? "bg-white" : "bg-gray-50/50"}
        ${isToday ? "bg-blue-50/50" : ""}
        hover:bg-gray-50 transition-colors group
      `}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          className={`
            text-sm font-medium
            ${
              isToday
                ? "bg-blue-500 text-white w-7 h-7 rounded-full flex items-center justify-center"
                : ""
            }
            ${isCurrentMonth ? "text-gray-700" : "text-gray-400"}
          `}
        >
          {date.date()}
        </span>
        <Button
          type="text"
          size="small"
          icon={<PlusOutlined />}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => onAddTask(date)}
        />
      </div>

      <div className="space-y-1 overflow-y-auto max-h-[80px]">
        {tasks.slice(0, 3).map((task) => (
          <div
            key={task.id}
            onClick={() => onTaskClick(task)}
            className={`
              text-xs p-1.5 rounded cursor-pointer truncate
              transition-all hover:scale-[1.02]
            `}
            style={{ backgroundColor: statusConfig[task.status].bgColor }}
          >
            <div className="flex items-center gap-1">
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: statusConfig[task.status].color }}
              />
              <span className="truncate text-gray-700">{task.title}</span>
            </div>
          </div>
        ))}
        {tasks.length > 3 && (
          <div className="text-xs text-gray-400 pl-1">
            +{tasks.length - 3} more
          </div>
        )}
      </div>
    </div>
  );
}

export function CalendarView() {
  const [viewMode, setViewMode] = useState<ViewMode>("month");
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs | null>(null);

  const { data: tasksResponse, isLoading } = useTasks();
  const tasks = tasksResponse?.content || [];

  // Get calendar days based on view mode
  const calendarDays = useMemo(() => {
    const days: dayjs.Dayjs[] = [];

    if (viewMode === "day") {
      days.push(currentDate);
    } else if (viewMode === "week") {
      const startOfWeek = currentDate.startOf("week");
      for (let i = 0; i < 7; i++) {
        days.push(startOfWeek.add(i, "day"));
      }
    } else {
      // Month view - include days from prev/next month to fill grid
      const startOfMonth = currentDate.startOf("month");
      const endOfMonth = currentDate.endOf("month");
      const startOfCalendar = startOfMonth.startOf("week");
      const endOfCalendar = endOfMonth.endOf("week");

      let day = startOfCalendar;
      while (day.isSameOrBefore(endOfCalendar)) {
        days.push(day);
        day = day.add(1, "day");
      }
    }

    return days;
  }, [viewMode, currentDate]);

  // Group tasks by date
  const tasksByDate = useMemo(() => {
    const grouped: Record<string, Task[]> = {};

    tasks.forEach((task) => {
      if (task.dueDate) {
        const dateKey = dayjs(task.dueDate).format("YYYY-MM-DD");
        if (!grouped[dateKey]) grouped[dateKey] = [];
        grouped[dateKey].push(task);
      }
    });

    return grouped;
  }, [tasks]);

  const navigate = (direction: "prev" | "next") => {
    const unit =
      viewMode === "day" ? "day" : viewMode === "week" ? "week" : "month";
    setCurrentDate(
      direction === "prev"
        ? currentDate.subtract(1, unit)
        : currentDate.add(1, unit)
    );
  };

  const goToToday = () => setCurrentDate(dayjs());

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleAddTask = (date: dayjs.Dayjs) => {
    setSelectedTask(null);
    setSelectedDate(date);
    setIsModalOpen(true);
  };

  const getHeaderTitle = () => {
    if (viewMode === "day") return currentDate.format("MMMM D, YYYY");
    if (viewMode === "week")
      return `Week ${currentDate.week()}, ${currentDate.format("YYYY")}`;
    return currentDate.format("MMMM YYYY");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-3">
          <Button.Group>
            <Button icon={<LeftOutlined />} onClick={() => navigate("prev")} />
            <Button icon={<RightOutlined />} onClick={() => navigate("next")} />
          </Button.Group>
          <Button onClick={goToToday}>Today</Button>
          <h2 className="text-xl font-semibold text-gray-800 ml-2">
            {getHeaderTitle()}
          </h2>
        </div>

        <Segmented
          value={viewMode}
          onChange={(value) => setViewMode(value as ViewMode)}
          options={[
            { label: "Day", value: "day" },
            { label: "Week", value: "week" },
            { label: "Month", value: "month" },
          ]}
        />
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 bg-white rounded-xl shadow-sm overflow-hidden">
        {viewMode !== "day" && (
          <div className="grid grid-cols-7 border-b border-gray-100">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div
                key={day}
                className="py-3 text-center text-sm font-medium text-gray-500 border-r border-gray-100 last:border-r-0"
              >
                {day}
              </div>
            ))}
          </div>
        )}

        {viewMode === "day" ? (
          <DayView
            date={currentDate}
            tasks={tasksByDate[currentDate.format("YYYY-MM-DD")] || []}
            onTaskClick={handleTaskClick}
            onAddTask={() => handleAddTask(currentDate)}
          />
        ) : (
          <div
            className={`grid ${
              viewMode === "week" ? "grid-cols-7 grid-rows-1" : "grid-cols-7"
            }`}
          >
            {calendarDays.map((day) => (
              <CalendarCell
                key={day.format("YYYY-MM-DD")}
                date={day}
                tasks={tasksByDate[day.format("YYYY-MM-DD")] || []}
                isCurrentMonth={day.month() === currentDate.month()}
                isToday={day.isSame(dayjs(), "day")}
                onTaskClick={handleTaskClick}
                onAddTask={handleAddTask}
              />
            ))}
          </div>
        )}
      </div>

      {/* Task Modal */}
      <TaskModal
        open={isModalOpen}
        task={selectedTask}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTask(null);
          setSelectedDate(null);
        }}
        defaultStatus={Status.PENDING}
      />
    </div>
  );
}

// Day view component
function DayView({
  date,
  tasks,
  onTaskClick,
  onAddTask,
}: {
  date: dayjs.Dayjs;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onAddTask: () => void;
}) {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-800">
            {date.format("dddd")}
          </h3>
          <p className="text-gray-500">{date.format("MMMM D, YYYY")}</p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={onAddTask}
          className="bg-blue-500 hover:bg-blue-600"
        >
          Add Task
        </Button>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No tasks scheduled for this day</p>
          <Button type="link" onClick={onAddTask}>
            Create a task
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => onTaskClick(task)}
              className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
            >
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: statusConfig[task.status].color }}
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-800 truncate">
                  {task.title}
                </h4>
                {task.description && (
                  <p className="text-sm text-gray-500 truncate">
                    {task.description}
                  </p>
                )}
              </div>
              <PriorityBadge priority={task.priority} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
