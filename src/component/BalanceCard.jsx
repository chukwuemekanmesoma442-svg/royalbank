
import React, { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { BankContext } from "../context/BankContext";

function BalanceCard() {
  const { t } = useTranslation();
  const [showBalance, setShowBalance] = useState(true);

  const { selectedCustomer, isAdmin } = useContext(BankContext);

  const customerData = selectedCustomer;
  const customer = customerData?.customer || {};
  const account = customerData?.account || {};

  const savedCurrency = account.currency || customer.currency || "GBP";

  const currency = ["GBP", "USD", "EUR", "CAD", "AUD"].includes(savedCurrency)
    ? savedCurrency
    : "GBP";

  const rawBalance = String(account.balance ?? "0");
  const numericBalance = Number(rawBalance.replace(/[^0-9.-]/g, ""));

  const formattedBalance = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(numericBalance) ? numericBalance : 0);

  if (!customerData) {
    return (
      <div
        style={{
          background: "#111827",
          border: "1px solid #273449",
          borderRadius: "20px",
          padding: "24px",
          marginTop: "20px",
          color: "#cbd5e1",
        }}
      >
        {isAdmin
          ? "Select a customer to view their balance."
          : "Your account information is unavailable."}
      </div>
    );
  }

  const accountNumber =
    account.accountNumber || customer.accountNumber || "—";

  const accountStatus = account.status || customer.status || "Active";

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #071426 0%, #0B2343 55%, #123967 100%)",
        border: "1px solid rgba(212,175,55,0.25)",
        borderRadius: "24px",
        padding: "24px",
        color: "#FFFFFF",
        marginTop: "20px",
        boxShadow: "0 12px 35px rgba(0,0,0,0.22)",
      }}
    >
      {/* Decorative background glow */}
      <div
        style={{
          position: "absolute",
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          background: "rgba(56,132,255,0.10)",
          filter: "blur(45px)",
          top: "-100px",
          right: "-60px",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div>
            <p
              style={{
                margin: 0,
                fontSize: "11px",
                letterSpacing: "2px",
                color: "#D6B85A",
                fontWeight: "700",
              }}
            >
              ROYAL BANK
            </p>

            <p
              style={{
                margin: "6px 0 0",
                fontSize: "12px",
                color: "#AFC2D8",
              }}
            >
              {t("availableBalance")}
            </p>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "20px",
              padding: "7px 11px",
              fontSize: "10px",
              letterSpacing: "0.5px",
              color: "#D6B85A",
              fontWeight: "600",
            }}
          >
            PERSONAL CURRENT ACCOUNT
          </div>
        </div>

        {/* Balance and visibility */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            marginTop: "18px",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(25px, 6vw, 36px)",
              fontWeight: "700",
              letterSpacing: "-1px",
              lineHeight: 1.2,
              overflowWrap: "anywhere",
            }}
          >
            {showBalance ? formattedBalance : "••••••••"}
          </h1>

          <button
            type="button"
            onClick={() => setShowBalance((prev) => !prev)}
            aria-label={showBalance ? "Hide balance" : "Show balance"}
            style={{
              flexShrink: 0,
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#FFFFFF",
              borderRadius: "12px",
              padding: "9px 12px",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            {showBalance ? "Hide" : "Show"}
          </button>
        </div>

        {/* Gold accent */}
        <div
          style={{
            width: "52px",
            height: "3px",
            borderRadius: "10px",
            background: "linear-gradient(90deg, #E5C76B, #A77C23)",
            marginTop: "18px",
          }}
        />

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: "rgba(255,255,255,0.12)",
            margin: "22px 0 18px",
          }}
        />

        {/* Account details */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1 1 120px", minWidth: 0 }}>
            <p
              style={{
                margin: 0,
                fontSize: "11px",
                color: "#91A8C4",
                letterSpacing: "0.5px",
              }}
            >
              {t("account")}
            </p>

            <p
              style={{
                margin: "7px 0 0",
                fontSize: "14px",
                fontWeight: "600",
                color: "#FFFFFF",
              }}
            >
              {t("currentAccount")}
            </p>
          </div>

          <div
            style={{
              flex: "1 1 120px",
              minWidth: 0,
              textAlign: "right",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "11px",
                color: "#91A8C4",
                letterSpacing: "0.5px",
              }}
            >
              {t("number")}
            </p>

            <p
              style={{
                margin: "7px 0 0",
                fontSize: "14px",
                fontWeight: "600",
                color: "#FFFFFF",
                overflowWrap: "anywhere",
              }}
            >
              {accountNumber}
            </p>
          </div>
        </div>

        {/* Account status */}
        <div style={{ marginTop: "20px" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              padding: "8px 13px",
              borderRadius: "30px",
              fontSize: "12px",
              color: "#E5C76B",
              fontWeight: "600",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "#45D483",
                display: "inline-block",
              }}
            />
            {accountStatus} {t("account")}
          </span>
        </div>
      </div>
    </div>
  );
}

export default BalanceCard;
