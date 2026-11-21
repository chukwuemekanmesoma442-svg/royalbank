
import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import { BankContext } from "../context/BankContext";

function DashboardWelcome() {
  const { t } = useTranslation();
  const { selectedCustomer } = useContext(BankContext);

  const customerName =
    selectedCustomer?.customer?.name || "Customer";

  const today = new Date();

  const date = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      style={{
        marginTop: "22px",
        marginBottom: "22px",
        padding: "25px 22px",
        borderRadius: "22px",
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #07172B 0%, #102D4C 55%, #173D61 100%)",
        border: "1px solid rgba(212,175,55,0.22)",
        boxShadow: "0 12px 28px rgba(3,15,30,0.15)",
      }}
    >
      {/* Decorative glow */}
      <div
        style={{
          position: "absolute",
          width: "180px",
          height: "180px",
          borderRadius: "50%",
          right: "-75px",
          top: "-85px",
          background: "rgba(212,175,55,0.07)",
          pointerEvents: "none",
        }}
      />

      {/* Top label */}
      <div
        style={{
          color: "#D4AF37",
          fontSize: "9px",
          letterSpacing: "3px",
          fontWeight: "700",
          marginBottom: "17px",
          position: "relative",
        }}
      >
        ROYAL BANK
      </div>

      {/* Greeting */}
      <div
        style={{
          color: "#B5C6D9",
          fontSize: "14px",
          marginBottom: "5px",
          fontWeight: "400",
        }}
      >
        {t("goodDay")},
      </div>

      {/* Stylish customer name */}
      <h2
        style={{
          margin: 0,
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: "clamp(27px, 6vw, 36px)",
          fontWeight: "400",
          fontStyle: "normal",
          letterSpacing: "0.3px",
          lineHeight: "1.3",
          color: "#FFFFFF",
          overflowWrap: "anywhere",
          position: "relative",
        }}
      >
        {customerName}
        <span style={{ color: "#D4AF37" }}>.</span>
      </h2>

      {/* Gold divider */}
      <div
        style={{
          width: "42px",
          height: "2px",
          borderRadius: "2px",
          background: "#D4AF37",
          marginTop: "17px",
          marginBottom: "13px",
        }}
      />

      {/* Date */}
      <div
        style={{
          color: "#A8BCD2",
          fontSize: "12px",
          letterSpacing: "0.5px",
          position: "relative",
        }}
      >
        {date}
      </div>

      {/* Demo indicator */}
      <div
        style={{
          position: "absolute",
          top: "23px",
          right: "18px",
          fontSize: "8px",
          letterSpacing: "1.3px",
          fontWeight: "700",
          color: "#f20606",
          border: "1px solid rgba(212,175,55,0.25)",
          background: "rgba(212,175,55,0.07)",
          borderRadius: "20px",
          padding: "6px 9px",
        }}
      >
        seasons greetings
      </div>
    </div>
  );
}

export default DashboardWelcome;
