
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import logo from "../assets/logo.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      console.error(err);
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <img
          src={logo}
          alt="Royal Bank Logo"
          style={styles.logo}
        />

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />

          {error && <p style={styles.error}>{error}</p>}

          <button
            type="submit"
            style={styles.button}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p style={styles.footer}>© 2026 Royal Bank</p>
        <p style={styles.notice}>
          Banking prototype · Simulated environment
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#07182D",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  },

  card: {
    width: "100%",
    maxWidth: "380px",
    background: "#d8dbde",
    padding: "35px 25px",
    borderRadius: "18px",
    border: "1px solid rgba(212,175,55,0.25)",
    boxSizing: "border-box",
    textAlign: "center",
    boxShadow: "0 15px 45px rgba(0,0,0,0.25)",
  },

  logo: {
    width: "130px",
    height: "130px",
    objectFit: "contain",
    display: "block",
    margin: "0 auto 30px",
  },

  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "15px",
    background: "#f7f8f9",
    border: "1px solid #294561",
    borderRadius: "10px",
    color: "#fff",
    outline: "none",
    boxSizing: "border-box",
    fontSize: "14px",
  },

  button: {
    width: "100%",
    padding: "15px",
    marginTop: "5px",
    background: "#D4AF37",
    color: "#07182D",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    fontSize: "15px",
    cursor: "pointer",
  },

  error: {
    color: "#ff8a8a",
    fontSize: "13px",
    marginBottom: "12px",
  },

  footer: {
    color: "#A9BED2",
    fontSize: "12px",
    marginTop: "25px",
  },

  notice: {
    color: "#D4AF37",
    fontSize: "10px",
    marginTop: "8px",
  },
};
