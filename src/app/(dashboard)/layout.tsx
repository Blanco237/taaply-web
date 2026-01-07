"use client";

import { useState } from "react";
import { Layout, Menu, Button, Avatar, Dropdown, Spin } from "antd";
import {
  AppstoreOutlined,
  CalendarOutlined,
  UnorderedListOutlined,
  PlusOutlined,
  LogoutOutlined,
  UserOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStatus, useLogout } from "@/hooks/useAuth";
import { TaskModal } from "@/components/modals/TaskModal";

const { Sider, Header, Content } = Layout;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const pathname = usePathname();
  const { user, isLoading } = useAuthStatus();
  const logout = useLogout();

  // Map pathname to menu key
  const getSelectedKey = () => {
    if (pathname.includes("/calendar")) return "calendar";
    if (pathname.includes("/list")) return "list";
    return "kanban";
  };

  const menuItems = [
    {
      key: "kanban",
      icon: <AppstoreOutlined />,
      label: <Link href="/">Kanban</Link>,
    },
    {
      key: "calendar",
      icon: <CalendarOutlined />,
      label: <Link href="/calendar">Calendar</Link>,
    },
    {
      key: "list",
      icon: <UnorderedListOutlined />,
      label: <Link href="/list">List</Link>,
    },
  ];

  const userMenuItems = [
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
      onClick: () => logout.mutate(),
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <Layout className="min-h-screen!">
      {/* Sidebar */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        theme="light"
        className="border-r border-gray-100 shadow-sm"
        width={240}
        collapsedWidth={80}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-gray-100">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            {!collapsed && (
              <span className="text-lg font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Taaply
              </span>
            )}
          </Link>
        </div>

        {/* Add Task Button */}
        <div className="p-3">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsTaskModalOpen(true)}
            className={`
              ${collapsed ? "w-full" : "w-full"} h-10 rounded-xl font-medium
              bg-gradient-to-r from-blue-500 to-blue-600 border-none
              hover:from-blue-600 hover:to-blue-700
            `}
          >
            {!collapsed && "New Task"}
          </Button>
        </div>

        {/* Navigation Menu */}
        <Menu
          mode="inline"
          selectedKeys={[getSelectedKey()]}
          items={menuItems}
          className="border-none px-2"
          style={{ marginTop: "8px" }}
        />
      </Sider>

      <Layout>
        {/* Header */}
        <Header className="bg-white px-4 flex items-center justify-between border-b border-gray-100 h-16">
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-500"
          />

          {/* User Dropdown */}
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-colors">
              <Avatar
                size={32}
                icon={<UserOutlined />}
                className="bg-gradient-to-br from-blue-400 to-purple-400"
              />
              {user && (
                <span className="text-sm text-gray-600 hidden sm:block">
                  {user.email}
                </span>
              )}
            </div>
          </Dropdown>
        </Header>

        {/* Main Content */}
        <Content className="p-6 bg-gray-50/50">
          <div className="h-full">{children}</div>
        </Content>
      </Layout>

      {/* Global Task Modal */}
      <TaskModal
        open={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
      />
    </Layout>
  );
}
