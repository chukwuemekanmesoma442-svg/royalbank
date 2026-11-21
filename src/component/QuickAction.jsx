
import React from "react";
import { useTranslation } from "react-i18next";
import {
  FiSend,
  FiCreditCard,
  FiShield,
  FiDollarSign,
} from "react-icons/fi";

function QuickAction({ setPage }) {
  const { t } = useTranslation();

  const actions = [
    {
      icon: <FiSend size={21} />,
      title: t("transfer"),
      page: "transfer",
    },
    {
      icon: <FiDollarSign size={21} />,
      title: t("payments"),
      page: "transactions",
    },
    {
      icon: <FiCreditCard size={21} />,
      title: t("cards"),
      page: "cards",
    },
    {
      icon: <FiShield size={21} />,
      title: t("securityCode"),
      page: "security",
    },
  ];

  return (
    <div style={{ marginTop: "28px" }}>
      {/* Header */}
      <div style={{ marginBottom: "16px" }}>
        <h3
          style={{
            color: "#102B49",
            margin: 0,
            fontSize: "18px",
            fontWeight: "700",
          }}
        >
          {t("quickActions")}
        </h3>

        <p
          style={{
            margin: "6px 0 0",
            color: "#8392A6",
            fontSize: "12px",
          }}
        >
          Account shortcuts
        </p>
      </div>

      {/* Action Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "13px",
        }}
      >
        {actions.map((item) => (
          <button
            key={item.page}
            type="button"
            onClick={() => setPage(item.page)}
            style={{
              background: "linear-gradient(145deg, #102B49, #0A1C32)",
              border: "1px solid rgba(212,175,55,0.18)",
              borderRadius: "18px",
              padding: "18px 15px",
              textAlign: "left",
              boxShadow: "0 6px 18px rgba(8,27,48,0.08)",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              width: "100%",
              minHeight: "105px",
              color: "#fff",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 10px 22px rgba(8,27,48,0.16)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 6px 18px rgba(8,27,48,0.08)";
            }}
          >
            {/* Icon */}
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "13px",
                background: "rgba(212,175,55,0.10)",
                border: "1px solid rgba(212,175,55,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#D4AF37",
                marginBottom: "14px",
              }}
            >
              {item.icon}
            </div>

            {/* Title */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "6px",
              }}
            >
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#F5F7FB",
                }}
              >
                {item.title}
              </span>

              <span
                style={{
                  color: "#D4AF37",
                  fontSize: "15px",
                }}
              >
                ›
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuickAction;
