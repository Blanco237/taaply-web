"use client";

import { useState } from "react";
import { Modal, List, Button, Form, Input, Popconfirm, message } from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import {
  useCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
} from "@/hooks/useCategories";
import { categoryColors } from "@/utils/constants";
import { Category } from "@/types";

interface ManageCategoriesModalProps {
  open: boolean;
  onClose: () => void;
}

type Mode = "LIST" | "EDIT";

const SimpleColorPicker = ({
  value,
  onChange,
}: {
  value?: string;
  onChange?: (val: string) => void;
}) => (
  <div className="flex flex-wrap gap-2">
    {categoryColors.map((c) => (
      <div
        key={c}
        onClick={() => onChange?.(c)}
        className={`w-8 h-8 rounded-full cursor-pointer border-2 transition-transform ${
          value === c
            ? "border-blue-500 scale-110"
            : "border-transparent hover:scale-105"
        }`}
        style={{ backgroundColor: c }}
      />
    ))}
  </div>
);

export function ManageCategoriesModal({
  open,
  onClose,
}: ManageCategoriesModalProps) {
  const [mode, setMode] = useState<Mode>("LIST");
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [form] = Form.useForm();

  const { data: categories = [], isLoading } = useCategories();
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    form.setFieldsValue({
      name: category.name,
      color: category.color,
    });
    setMode("EDIT");
  };

  const handleAdd = () => {
    setEditingCategory(null);
    form.resetFields();
    setMode("EDIT");
  };

  const handleBack = () => {
    setMode("LIST");
    setEditingCategory(null);
    form.resetFields();
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteCategory.mutateAsync(id);
      message.success("Category deleted");
    } catch {
      message.error("Failed to delete category");
    }
  };

  const handleSave = async (values: { name: string; color: string }) => {
    try {
      if (editingCategory) {
        await updateCategory.mutateAsync({
          id: editingCategory.id,
          data: values,
        });
        message.success("Category updated");
      } else {
        await createCategory.mutateAsync(values);
        message.success("Category created");
      }
      handleBack();
    } catch {
      message.error(
        editingCategory
          ? "Failed to update category"
          : "Failed to create category"
      );
    }
  };

  return (
    <Modal
      open={open}
      title={
        mode === "LIST" ? (
          "Manage Categories"
        ) : (
          <div className="flex items-center gap-2">
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              onClick={handleBack}
              size="small"
            />
            {editingCategory ? "Edit Category" : "New Category"}
          </div>
        )
      }
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      {mode === "LIST" ? (
        <div className="flex flex-col gap-4">
          <Button
            type="dashed"
            block
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            Add New Category
          </Button>

          <List
            loading={isLoading}
            dataSource={categories}
            renderItem={(category) => (
              <List.Item
                actions={[
                  <Button
                    key="edit"
                    type="text"
                    icon={<EditOutlined />}
                    onClick={() => handleEdit(category)}
                  />,
                  <Popconfirm
                    key="delete"
                    title="Delete category?"
                    description="This action cannot be undone."
                    onConfirm={() => handleDelete(category.id)}
                    okText="Yes"
                    cancelText="No"
                  >
                    <Button type="text" danger icon={<DeleteOutlined />} />
                  </Popconfirm>,
                ]}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="font-medium">{category.name}</span>
                </div>
              </List.Item>
            )}
          />
        </div>
      ) : (
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: "Please enter a name" }]}
          >
            <Input placeholder="Category name" />
          </Form.Item>

          <Form.Item
            name="color"
            label="Color"
            rules={[{ required: true, message: "Please select a color" }]}
          >
            <SimpleColorPicker />
          </Form.Item>

          <div className="flex justify-end gap-2 mt-4">
            <Button onClick={handleBack}>Cancel</Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={createCategory.isPending || updateCategory.isPending}
            >
              Save
            </Button>
          </div>
        </Form>
      )}
    </Modal>
  );
}
