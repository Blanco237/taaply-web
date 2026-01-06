"use client";

import { useState } from "react";
import { Form, Input, Button, Divider, message } from "antd";
import { GoogleOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useLogin, useGoogleAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const [form] = Form.useForm();
  const login = useLogin();
  const googleAuth = useGoogleAuth();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleSubmit = async (values: { email: string; password: string }) => {
    setIsLoggingIn(true);
    try {
      await login.mutateAsync(values);
      message.success("Welcome back!");
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Login failed";
      message.error(errorMessage);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleAuth.mutateAsync();
      message.success("Welcome!");
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Google login failed";
      message.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="w-full max-w-md">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Taaply
          </h1>
          <p className="text-gray-500 mt-2">
            Welcome back! Sign in to continue.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg shadow-gray-200/50 p-8">
          {/* Google Sign In */}
          <Button
            size="large"
            icon={<GoogleOutlined />}
            onClick={handleGoogleLogin}
            loading={googleAuth.isPending}
            className="w-full h-12 rounded-xl font-medium border-gray-200 hover:border-gray-300"
          >
            Continue with Google
          </Button>

          <Divider className="text-gray-400">or</Divider>

          {/* Email/Password Form */}
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            requiredMark={false}
          >
            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Please enter a valid email" },
              ]}
            >
              <Input
                prefix={<MailOutlined className="text-gray-400" />}
                placeholder="Email address"
                size="large"
                className="rounded-xl"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Please enter your password" },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="Password"
                size="large"
                className="rounded-xl"
              />
            </Form.Item>

            <Form.Item className="mb-2">
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={isLoggingIn}
                className="w-full h-12 rounded-xl font-medium bg-gradient-to-r from-blue-500 to-blue-600 border-none hover:from-blue-600 hover:to-blue-700"
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>

          {/* Sign Up Link */}
          <p className="text-center text-gray-500 mt-4">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-blue-500 hover:text-blue-600 font-medium"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
