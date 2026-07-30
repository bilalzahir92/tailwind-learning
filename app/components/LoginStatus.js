"use client";

import { useState } from "react";

export default function LoginStatus() {

  const [isLogin, setIsLogin] = useState(false);

  return (
    <div>
      {
        isLogin ? (
          <h2>Welcome Bilal</h2>
        ) : (
          <h2>Please Login</h2>
        )
      }

      <button onClick={() => setIsLogin(!isLogin)}>
        Change Status
      </button>
    </div>
  );
}