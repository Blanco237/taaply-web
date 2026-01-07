"use client";

import { Button, message } from "antd";
import { GoogleOutlined } from "@ant-design/icons";
import { useGoogleAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const googleAuth = useGoogleAuth();

  const handleGoogleLogin = async () => {
    try {
      await googleAuth.mutateAsync();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Google login failed";
      message.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Taaply
          </h1>
          <p className="text-gray-500 mt-2">
            Welcome back! Sign in to continue.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg shadow-gray-200/50 p-8 border border-gray-200 rounded-2xl py-8">
          <Button
            size="large"
            icon={<GoogleOutlined />}
            onClick={handleGoogleLogin}
            loading={googleAuth.isPending}
            className="w-full h-12 rounded-xl font-medium border-gray-200 hover:border-gray-300"
          >
            Continue with Google
          </Button>
        </div>
      </div>
    </div>
  );
}
