
import React, { useContext } from "react";
import { BankContext } from "../context/BankContext";

function BankCard() {
  const { selectedCustomer } = useContext(BankContext);

  const customerData = selectedCustomer;

  const customer = customerData?.customer || {};
  const account = customerData?.account || {};
  const card = customerData?.card || {};

  if (!customerData) {
    return (
      <div
        style={{
          marginTop: "20px",
          background: "#fff",
          borderRadius: "20px",
          padding: "20px",
          color: "#777",
        }}
      >
        Card information is unavailable.
      </div>
    );
  }

  const accountNumber =
    account.accountNumber ||
    customer.accountNumber ||
    "•••• •••• •••• 0000";

  const displayNumber = accountNumber.includes("*")
    ? accountNumber.replace("****", "•••• •••• •••• ")
    : accountNumber;

  return (
    <div
      style={{
        marginTop: "22px",
        padding: "24px",
        borderRadius: "24px",
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #06152D 0%, #102D50 48%, #174574 100%)",
        color: "#fff",
        boxShadow: "0 16px 36px rgba(3, 18, 40, 0.22)",
        border: "1px solid rgba(212,175,55,0.25)",
        minHeight: "215px",
      }}
    >
      {/* Decorative background glow */}
      <div
        style={{
          position: "absolute",
          width: "190px",
          height: "190px",
          borderRadius: "50%",
          background: "rgba(212,175,55,0.08)",
          top: "-85px",
          right: "-55px",
          pointerEvents: "none",
        }}
      />

      {/* Card header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div>
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "3px",
              color: "#D4AF37",
              marginBottom: "5px",
              fontWeight: "700",
            }}
          >
            ROYAL BANK
          </div>

          <div style={{ fontSize: "19px", fontWeight: "700" }}>
            Debit Card
          </div>
        </div>

        <div
          style={{
            border: "1px solid rgba(212,175,55,0.4)",
            borderRadius: "20px",
            padding: "6px 11px",
            color: "#E6C76A",
            fontSize: "9px",
            letterSpacing: "1.5px",
            fontWeight: "bold",
          }}
        >
          DEBIT CARD
        </div>
      </div>

      {/* Card chip */}
      <div
        style={{
          width: "48px",
          height: "37px",
          marginTop: "23px",
          borderRadius: "8px",
          background:
            "linear-gradient(135deg, #F4D982, #C99B2E, #E8C65D)",
          border: "1px solid rgba(255,255,255,0.35)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "0",
            background:
              "linear-gradient(to right, transparent 32%, rgba(120,80,10,0.35) 33%, rgba(120,80,10,0.35) 36%, transparent 37%, transparent 64%, rgba(120,80,10,0.35) 66%, rgba(120,80,10,0.35) 69%, transparent 70%), linear-gradient(to bottom, transparent 45%, rgba(120,80,10,0.35) 47%, rgba(120,80,10,0.35) 51%, transparent 53%)",
          }}
        />
      </div>

      {/* Card number */}
      <div
        style={{
          marginTop: "22px",
          fontSize: "clamp(16px, 4vw, 21px)",
          letterSpacing: "2px",
          fontWeight: "600",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 1,
        }}
      >
        {displayNumber}
      </div>

      {/* Card holder + expiry */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "12px",
          marginTop: "24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              color: "#B8C9DC",
              fontSize: "9px",
              letterSpacing: "1.8px",
            }}
          >
            CARD HOLDER
          </div>

          <div
            style={{
              marginTop: "6px",
              fontSize: "13px",
              fontWeight: "600",
              textTransform: "uppercase",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {customer.name || "CUSTOMER"}
          </div>
        </div>

        <div style={{ textAlign: "center", flexShrink: 0 }}>
          <div
            style={{
              color: "#B8C9DC",
              fontSize: "9px",
              letterSpacing: "1.8px",
            }}
          >
            EXPIRES
          </div>

          <div style={{ marginTop: "6px", fontSize: "13px", fontWeight: "600" }}>
            {card.expiry || "—"}
          </div>
        </div>

        <div
          style={{
            textAlign: "right",
            fontWeight: "900",
            fontSize: "21px",
            letterSpacing: "-1px",
            color: "#fff",
            flexShrink: 0,
          }}
        >
          VISA
        </div>
      </div>

      {/* Prototype disclosure */}
      <div
        style={{
          marginTop: "18px",
          paddingTop: "10px",
          borderTop: "1px solid rgba(255,255,255,0.12)",
          fontSize: "8px",
          letterSpacing: "1.4px",
          color: "#AFC2D9",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
          FOR ONLINE PAYMENTS
        </div>
    </div>
  );
}

export default BankCard;
