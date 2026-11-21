
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function AdminLogin({ setPage }) {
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
      setError("Unable to sign in. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Staff Sign In</h2>
        <p style={styles.subtitle}>Authorized personnel only</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Staff email"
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

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <button
          onClick={() => setPage("login")}
          style={styles.backButton}
        >
          Back to Customer Login
        </button>

        <p style={styles.notice}>Royal Bank · Prototype Staff Portal</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#07182D",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  },

  card: {
    width: "100%",
    maxWidth: "380px",
    background: "#102B48",
    padding: "30px 25px",
    borderRadius: "18px",
    border: "1px solid rgba(212,175,55,0.25)",
    textAlign: "center",
    boxSizing: "border-box",
  },

  title: {
    color: "#D4AF37",
    margin: "0 0 10px",
    fontSize: "24px",
  },

  subtitle: {
    color: "#A9BED2",
    fontSize: "13px",
    marginBottom: "25px",
  },

  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "15px",
    background: "#07182B",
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
    background: "#D4AF37",
    color: "#07182D",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    fontSize: "15px",
    cursor: "pointer",
  },

  backButton: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    background: "transparent",
    color: "#A9BED2",
    border: "1px solid #294561",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "13px",
  },

  error: {
    color: "#ff8a8a",
    fontSize: "13px",
  },

  notice: {
    color: "#D4AF37",
    fontSize: "10px",
    marginTop: "25px",
  },
};
