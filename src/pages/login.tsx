import React from "react";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md p-8 border rounded-md bg-card">
        <h1 className="text-2xl font-semibold mb-6">Sign In</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border px-4 py-2 mb-4 rounded-md"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border px-4 py-2 mb-6 rounded-md"
        />

        <button className="w-full bg-primary text-primary-foreground py-2 rounded-md">
          Sign In
        </button>
      </div>
    </div>
  );
};

export default Login;
