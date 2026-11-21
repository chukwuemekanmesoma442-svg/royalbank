
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import logo from "../assets/logo.png";

export default function Login({ onAdminAccess }) {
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
        {/* Royal Bank Logo */}
        <img src={logo} alt="Royal Bank Logo" style={styles.logo} />

        {/* Customer Login */}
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
            style={styles.loginButton}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        {/* Bank History */}
        <div style={styles.history}>
          <div style={styles.historyTitle}>OUR HISTORY</div>

          <div style={styles.year}>1972</div>

          <div style={styles.historyHeading}>
            A Legacy of Banking
          </div>

          <p style={styles.historyText}>
            Built on a tradition of service, trust, and financial
            ambition. Since 1972, the Royal Bank story represents
            a commitment to helping individuals and communities
            move forward through every generation.
          </p>
        </div>

        {/* Discreet Staff Access */}
        <button
          type="button"
          onClick={() => onAdminAccess && onAdminAccess()}
          style={styles.staffButton}
        >
          ..
        </button>

        {/* Footer */}
        <p style={styles.footer}>© 2026 Royal Bank</p>
        <p style={styles.notice}>
         ROYAL BANK LLC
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
    background: "#f4f6f9",
    padding: "32px 25px",
    borderRadius: "18px",
    border: "1px solid rgba(212,175,55,0.25)",
    boxSizing: "border-box",
    textAlign: "center",
    boxShadow: "0 15px 45px rgba(0,0,0,0.25)",
  },

  logo: {
    width: "120px",
    height: "120px",
    objectFit: "contain",
    display: "block",
    margin: "0 auto 25px",
  },

  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "15px",
    background: "#fcfcfd",
    border: "1px solid #294561",
    borderRadius: "10px",
    color: "#151414",
    outline: "none",
    boxSizing: "border-box",
    fontSize: "14px",
  },

  loginButton: {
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

  history: {
    marginTop: "30px",
    padding: "22px 16px",
    borderTop: "1px solid rgba(212,175,55,0.2)",
    borderBottom: "1px solid rgba(212,175,55,0.2)",
  },

  historyTitle: {
    color: "#D4AF37",
    fontSize: "10px",
    letterSpacing: "3px",
    fontWeight: "bold",
  },

  year: {
    color: "#D4AF37",
    fontSize: "36px",
    fontWeight: "bold",
    marginTop: "12px",
    fontFamily: "Georgia, serif",
  },

  historyHeading: {
    color: "#110505",
    fontSize: "17px",
    fontWeight: "600",
    marginTop: "8px",
  },

  historyText: {
    color: "#a9abd2",
    fontSize: "12px",
    lineHeight: "1.8",
    marginTop: "12px",
  },

  staffButton: {
    background: "transparent",
    border: "none",
    color: "#71869B",
    fontSize: "10px",
    cursor: "pointer",
    marginTop: "14px",
    padding: "5px",
    letterSpacing: "1px",
  },

  error: {
    color: "#ff8a8a",
    fontSize: "13px",
    marginBottom: "12px",
  },

  footer: {
    color: "#A9BED2",
    fontSize: "12px",
    marginTop: "24px",
  },

  notice: {
    color: "#D4AF37",
    fontSize: "10px",
    marginTop: "8px",
  },
};
