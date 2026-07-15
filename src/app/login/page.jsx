"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API } from "@/services/api";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(API.login, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data?.message || "Invalid username or password");
        setLoading(false);
        return;
      }

      // ======================
      // Save Auth Data
      // ======================
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);
      localStorage.setItem("empn", data.empn);
      localStorage.setItem("role", data.role);

      // ======================
   // ======================
// Redirect
// ======================
       if (data.role === 1) {
        router.push("/admin");
       } else {
       router.push("/dashboard");
       }



    } catch (err) {
      console.error(err);
      alert("Server Error");
    }

    setLoading(false);
  };

  return (
    <div style={container}>
      <div style={glow}></div>

      <form style={card} onSubmit={handleLogin}>
        <h1 style={title}>🔐 Login</h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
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
          {loading ? "Loading..." : "Login"}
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
  position: "relative",
  overflow: "hidden",
};

const glow = {
  position: "absolute",
  width: 500,
  height: 500,
  background: "radial-gradient(circle,#00c6ff55,transparent)",
  top: -100,
  right: -100,
  filter: "blur(90px)",
};

const card = {
  width: 350,
  padding: 35,
  borderRadius: 20,
  backdropFilter: "blur(18px)",
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.1)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
  display: "flex",
  flexDirection: "column",
  gap: 18,
  zIndex: 2,
};

const title = {
  textAlign: "center",
  color: "#fff",
  marginBottom: 10,
  fontSize: 32,
};

const input = {
  padding: 14,
  borderRadius: 12,
  border: "none",
  outline: "none",
  fontSize: 15,
  background: "rgba(255,255,255,0.12)",
  color: "#fff",
};

const button = {
  padding: 14,
  borderRadius: 12,
  border: "none",
  background: "linear-gradient(135deg,#00c6ff,#0072ff)",
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
  cursor: "pointer",
};