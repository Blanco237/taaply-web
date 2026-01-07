"use client";

import { useState, useEffect } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  message,
  Divider,
} from "antd";
import { SettingOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { Task, CreateTaskDTO, Priority, Status } from "@/types";
import { useCategories } from "@/hooks/useCategories";
import { useCreateTask, useUpdateTask, useDeleteTask } from "@/hooks/useTasks";
import { priorityConfig, statusConfig } from "@/utils/constants";
import { ManageCategoriesModal } from "./ManageCategoriesModal";

interface TaskModalProps {
  open: boolean;
  task?: Task | null;
  onClose: () => void;
  defaultStatus?: Status;
}

export function TaskModal({
  open,
  task,
  onClose,
  defaultStatus = Status.PENDING,
}: TaskModalProps) {
  const [form] = Form.useForm();
  const [manageCategoriesOpen, setManageCategoriesOpen] = useState(false);
  const { data: categories = [] } = useCategories();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const isEditing = Boolean(task);

  useEffect(() => {
    if (open) {
      if (task) {
        form.setFieldsValue({
          title: task.title,
          description: task.description || "",
          categoryId: task.category?.id,
          priority: task.priority,
          status: task.status,
          dueDate: task.dueDate ? dayjs(task.dueDate) : null,
        });
      } else {
        form.resetFields();
        form.setFieldsValue({
          status: defaultStatus,
          priority: Priority.MEDIUM,
        });
      }
    }
  }, [open, task, form, defaultStatus]);

  const handleSubmit = async (
    values: CreateTaskDTO & { dueDate?: dayjs.Dayjs }
  ) => {
    const data: CreateTaskDTO = {
      title: values.title,
      description: values.description,
      categoryId: values.categoryId,
      priority: values.priority,
      status: values.status,
      dueDate: values.dueDate?.toISOString(),
    };

    try {
      if (isEditing) {
        await updateTask.mutateAsync({ id: task!.id, data });
        message.success("Task updated successfully");
      } else {
        await createTask.mutateAsync(data);
        message.success("Task created successfully");
      }
      onClose();
    } catch {
      message.error(
        isEditing ? "Failed to update task" : "Failed to create task"
      );
    }
  };

  const handleDelete = async () => {
    if (!task) return;

    try {
      await deleteTask.mutateAsync(task.id);
      message.success("Task deleted successfully");
      onClose();
    } catch {
      message.error("Failed to delete task");
    }
  };

  return (
    <Modal
      open={open}
      title={isEditing ? "Edit Task" : "Create Task"}
      onCancel={onClose}
      footer={null}
      destroyOnHidden
      styles={{
        body: {
          padding: "24px",
        },
        wrapper: {
          overflow: "hidden",
        },
      }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={false}
      >
        {/* Title */}
        <Form.Item
          name="title"
          label={<span className="text-gray-600 font-medium">Title</span>}
          rules={[{ required: true, message: "Please enter a title" }]}
        >
          <Input
            placeholder="Enter task title..."
            className="rounded-lg"
            size="large"
          />
        </Form.Item>

        {/* Description */}
        <Form.Item
          name="description"
          label={<span className="text-gray-600 font-medium">Description</span>}
        >
          <Input.TextArea
            placeholder="Add a description..."
            rows={3}
            className="rounded-lg"
          />
        </Form.Item>

        {/* Category & Priority row */}
        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            name="categoryId"
            label={<span className="text-gray-600 font-medium">Category</span>}
          >
            <Select
              placeholder="Select category"
              allowClear
              className="rounded-lg"
              options={categories.map((cat) => ({
                value: cat.id,
                label: (
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    {cat.name}
                  </div>
                ),
              }))}
              popupRender={(menu) => (
                <>
                  {menu}
                  <Divider style={{ margin: "8px 0" }} />
                  <Button
                    type="text"
                    block
                    icon={<SettingOutlined />}
                    onClick={() => setManageCategoriesOpen(true)}
                  >
                    Manage Categories
                  </Button>
                </>
              )}
            />
          </Form.Item>

          <Form.Item
            name="priority"
            label={<span className="text-gray-600 font-medium">Priority</span>}
            rules={[{ required: true }]}
          >
            <Select
              className="rounded-lg"
              options={Object.values(Priority).map((p) => ({
                value: p,
                label: (
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: priorityConfig[p].color }}
                    />
                    {priorityConfig[p].label}
                  </div>
                ),
              }))}
            />
          </Form.Item>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            name="status"
            label={<span className="text-gray-600 font-medium">Status</span>}
            rules={[{ required: true }]}
          >
            <Select
              className="rounded-lg"
              options={Object.values(Status).map((s) => ({
                value: s,
                label: (
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: statusConfig[s].color }}
                    />
                    {statusConfig[s].label}
                  </div>
                ),
              }))}
            />
          </Form.Item>

          <Form.Item
            name="dueDate"
            label={<span className="text-gray-600 font-medium">Due Date</span>}
          >
            <DatePicker
              className="w-full rounded-lg"
              placeholder="Select date"
              format="MMM D, YYYY"
            />
          </Form.Item>
        </div>

        {/* Actions */}
        <div className="flex justify-between pt-4 border-t border-gray-100">
          {isEditing ? (
            <Button
              danger
              onClick={handleDelete}
              loading={deleteTask.isPending}
            >
              Delete
            </Button>
          ) : (
            <div />
          )}

          <div className="flex gap-2">
            <Button onClick={onClose}>Cancel</Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={createTask.isPending || updateTask.isPending}
              className="bg-blue-500 hover:bg-blue-600"
            >
              {isEditing ? "Update" : "Create"}
            </Button>
          </div>
        </div>
      </Form>
      <ManageCategoriesModal
        open={manageCategoriesOpen}
        onClose={() => setManageCategoriesOpen(false)}
      />
    </Modal>
  );
}
