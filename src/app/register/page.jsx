"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API } from "@/services/api";

export default function RegisterPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [empn, setEmpn] = useState("");

  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API.base}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
          empn,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data?.message || "Registration failed");
        setLoading(false);
        return;
      }

      // ======================
      // Save Auth Data (same as login)
      // ======================
      alert("User registered successfully");
      router.push("/login");

      // ======================
      // Redirect
      // ======================
  

    } catch (err) {
      console.error(err);
      alert("Server Error");
    }

    setLoading(false);
  };

  return (
    <div style={container}>
      <form style={card} onSubmit={handleRegister}>
        <h1 style={title}>📝 Register</h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={input}
        />

        <input
          type="text"
          placeholder="EMP Number"
          value={empn}
          onChange={(e) => setEmpn(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button type="submit" style={button} disabled={loading}>
          {loading ? "Loading..." : "Register"}
        </button>
      </form>
    </div>
  );
}

/* ===================== STYLES ===================== */

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
};

const card = {
  width: 360,
  padding: 30,
  borderRadius: 20,
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(18px)",
  border: "1px solid rgba(255,255,255,0.1)",
  display: "flex",
  flexDirection: "column",
  gap: 15,
};

const title = {
  textAlign: "center",
  color: "#fff",
  fontSize: 28,
};

const input = {
  padding: 12,
  borderRadius: 10,
  border: "none",
  outline: "none",
  background: "rgba(255,255,255,0.12)",
  color: "#fff",
};

const button = {
  padding: 12,
  borderRadius: 10,
  border: "none",
  background: "linear-gradient(135deg,#00c6ff,#0072ff)",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
};