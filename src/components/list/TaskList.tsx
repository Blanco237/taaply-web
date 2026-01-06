"use client";

import { useState, useMemo } from "react";
import { Table, Input, Select, Button, Space, Popconfirm, Tooltip } from "antd";
import {
  SearchOutlined,
  FilterOutlined,
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  SortAscendingOutlined,
  SortDescendingOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import { Task, Status, Priority, TaskFilters } from "@/types";
import { useTasks, useDeleteTask } from "@/hooks/useTasks";
import { useCategories } from "@/hooks/useCategories";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { TaskModal } from "@/components/modals/TaskModal";
import { priorityConfig, statusConfig } from "@/utils/constants";

export function TaskList() {
  const [filters, setFilters] = useState<TaskFilters>({});
  const [searchText, setSearchText] = useState("");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [sortBy, setSortBy] = useState<"dueDate" | "priority" | "createdAt">(
    "createdAt"
  );

  const { data: tasks = [], isLoading } = useTasks(filters);
  const { data: categories = [] } = useCategories();
  const deleteTask = useDeleteTask();

  // Filter and sort tasks locally
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Apply search filter
    if (searchText) {
      const search = searchText.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(search) ||
          task.description?.toLowerCase().includes(search)
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0;

      if (sortBy === "dueDate") {
        const dateA = a.dueDate ? new Date(a.dueDate).getTime() : 0;
        const dateB = b.dueDate ? new Date(b.dueDate).getTime() : 0;
        comparison = dateA - dateB;
      } else if (sortBy === "priority") {
        const priorityOrder = { LOW: 0, MEDIUM: 1, HIGH: 2, URGENT: 3 };
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
      } else {
        comparison =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [tasks, searchText, sortBy, sortOrder]);

  const handleEdit = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteTask.mutate(id);
  };

  const handleAddTask = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  const columns: ColumnsType<Task> = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (title: string, record: Task) => (
        <div>
          <div className="font-medium text-gray-800">{title}</div>
          {record.description && (
            <div className="text-xs text-gray-500 mt-1 line-clamp-1">
              {record.description}
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 130,
      render: (status: Status) => <StatusBadge status={status} />,
    },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      width: 100,
      render: (priority: Priority) => <PriorityBadge priority={priority} />,
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      width: 140,
      render: (_, record: Task) =>
        record.category ? (
          <CategoryBadge category={record.category} />
        ) : (
          <span className="text-gray-400">-</span>
        ),
    },
    {
      title: "Due Date",
      dataIndex: "dueDate",
      key: "dueDate",
      width: 120,
      render: (date: string) =>
        date ? (
          <span className="text-sm text-gray-600">
            {dayjs(date).format("MMM D, YYYY")}
          </span>
        ) : (
          <span className="text-gray-400">-</span>
        ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      render: (_, record: Task) => (
        <Space>
          <Tooltip title="Edit">
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            />
          </Tooltip>
          <Popconfirm
            title="Delete task?"
            description="This action cannot be undone."
            onConfirm={() => handleDelete(record.id)}
            okButtonProps={{ danger: true }}
          >
            <Tooltip title="Delete">
              <Button
                type="text"
                size="small"
                danger
                icon={<DeleteOutlined />}
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Filters Bar */}
      <div className="flex flex-wrap items-center gap-3 mb-4 p-4 bg-white rounded-xl shadow-sm">
        {/* Search */}
        <Input
          placeholder="Search tasks..."
          prefix={<SearchOutlined className="text-gray-400" />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-64 rounded-lg"
          allowClear
        />

        {/* Status Filter */}
        <Select
          placeholder={
            <span className="flex items-center gap-2">
              <FilterOutlined /> Status
            </span>
          }
          allowClear
          className="w-40"
          value={filters.status}
          onChange={(value) => setFilters({ ...filters, status: value })}
          options={Object.values(Status).map((s) => ({
            value: s,
            label: statusConfig[s].label,
          }))}
        />

        {/* Priority Filter */}
        <Select
          placeholder={
            <span className="flex items-center gap-2">
              <FilterOutlined /> Priority
            </span>
          }
          allowClear
          className="w-40"
          value={filters.priority}
          onChange={(value) => setFilters({ ...filters, priority: value })}
          options={Object.values(Priority).map((p) => ({
            value: p,
            label: priorityConfig[p].label,
          }))}
        />

        {/* Category Filter */}
        <Select
          placeholder={
            <span className="flex items-center gap-2">
              <FilterOutlined /> Category
            </span>
          }
          allowClear
          className="w-40"
          value={filters.categoryId}
          onChange={(value) => setFilters({ ...filters, categoryId: value })}
          options={categories.map((c) => ({
            value: c.id,
            label: c.name,
          }))}
        />

        {/* Sort */}
        <Select
          value={sortBy}
          onChange={(value) => setSortBy(value)}
          className="w-36"
          options={[
            { value: "createdAt", label: "Created Date" },
            { value: "dueDate", label: "Due Date" },
            { value: "priority", label: "Priority" },
          ]}
        />

        <Button
          icon={
            sortOrder === "asc" ? (
              <SortAscendingOutlined />
            ) : (
              <SortDescendingOutlined />
            )
          }
          onClick={toggleSortOrder}
        />

        {/* Spacer */}
        <div className="flex-1" />

        {/* Add Task Button */}
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAddTask}
          className="bg-blue-500 hover:bg-blue-600"
        >
          Add Task
        </Button>
      </div>

      {/* Table */}
      <div className="flex-1 bg-white rounded-xl shadow-sm overflow-hidden">
        <Table
          dataSource={filteredTasks}
          columns={columns}
          rowKey="id"
          loading={isLoading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `${total} tasks`,
          }}
          className="task-list-table"
        />
      </div>

      {/* Task Modal */}
      <TaskModal
        open={isModalOpen}
        task={selectedTask}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTask(null);
        }}
      />
    </div>
  );
}
