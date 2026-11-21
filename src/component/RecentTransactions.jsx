
import React, { useContext } from "react";
import { BankContext } from "../context/BankContext";

function RecentTransactions({ onSelectTransfer }) {
  const {
    selectedCustomer,
    transfers,
    loadingTransfers,
    isAdmin,
  } = useContext(BankContext);

  const customerData = selectedCustomer;

  const allowedCurrencies = ["GBP", "USD", "EUR", "CAD", "AUD"];

  const savedCurrency =
    customerData?.account?.currency ||
    customerData?.customer?.currency ||
    "GBP";

  const currency = allowedCurrencies.includes(savedCurrency)
    ? savedCurrency
    : "GBP";

  const customerId = customerData?.id;

  const customerTransfers = customerId
    ? (transfers || []).filter(
        (transfer) => transfer.customerId === customerId
      )
    : [];

  const formatAmount = (amount) => {
    const numericAmount = Number(
      String(amount ?? "0")
        .replace(/,/g, "")
        .replace(/[^0-9.-]/g, "")
    );

    if (!Number.isFinite(numericAmount)) {
      return String(amount ?? "");
    }

    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numericAmount);
  };

  const formatDate = (value) => {
    if (!value) return "Processing date";

    const date = value?.toDate
      ? value.toDate()
      : new Date(value);

    if (isNaN(date.getTime())) return "Processing date";

    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const recentTransfers = [...customerTransfers]
    .sort((a, b) => {
      const dateA = a.createdAt?.toDate
        ? a.createdAt.toDate().getTime()
        : new Date(a.createdAt || 0).getTime();

      const dateB = b.createdAt?.toDate
        ? b.createdAt.toDate().getTime()
        : new Date(b.createdAt || 0).getTime();

      return dateB - dateA;
    })
    .slice(0, 5);

  const getStatusStyle = (status) => {
    const normalized = (status || "pending").toLowerCase();

    if (normalized === "successful" || normalized === "completed") {
      return {
        color: "#65D6A5",
        background: "rgba(34,197,94,0.10)",
        border: "rgba(34,197,94,0.20)",
      };
    }

    if (normalized === "failed") {
      return {
        color: "#FF8B8B",
        background: "rgba(239,68,68,0.10)",
        border: "rgba(239,68,68,0.20)",
      };
    }

    return {
      color: "#E6BD58",
      background: "rgba(212,175,55,0.10)",
      border: "rgba(212,175,55,0.20)",
    };
  };

  return (
    <div
      style={{
        background: "linear-gradient(145deg, #0B1C32, #102B49)",
        padding: "20px",
        borderRadius: "22px",
        marginTop: "24px",
        border: "1px solid rgba(212,175,55,0.18)",
        boxShadow: "0 12px 28px rgba(3,15,30,0.12)",
        color: "#fff",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          marginBottom: "18px",
        }}
      >
        <div>
          <h3
            style={{
              color: "#F5F7FB",
              margin: 0,
              fontSize: "18px",
              fontWeight: "700",
            }}
          >
            Recent Transactions
          </h3>

          <p
            style={{
              color: "#91A8C2",
              fontSize: "11px",
              margin: "6px 0 0",
            }}
          >
            Latest account activity
          </p>
        </div>

        <div
          style={{
            fontSize: "9px",
            letterSpacing: "1.2px",
            fontWeight: "700",
            color: "#D4AF37",
            border: "1px solid rgba(212,175,55,0.25)",
            borderRadius: "20px",
            padding: "7px 10px",
            whiteSpace: "nowrap",
          }}
        >
           HISTORY
        </div>
      </div>

      {/* Simulation notice */}
      <div
        style={{
          background: "rgba(212,175,55,0.06)",
          border: "1px solid rgba(212,175,55,0.12)",
          borderRadius: "10px",
          padding: "10px 12px",
          marginBottom: "14px",
          color: "#B9C9DA",
          fontSize: "11px",
          lineHeight: "1.5",
        }}
      >
        YOUR RECENT TRANSACTIONS
      </div>

      {/* Loading */}
      {loadingTransfers ? (
        <div
          style={{
            textAlign: "center",
            padding: "24px 10px",
            color: "#A6B8CC",
            fontSize: "13px",
          }}
        >
          Loading transactions...
        </div>
      ) : !customerId ? (
        <div
          style={{
            textAlign: "center",
            padding: "22px 10px",
            color: "#A6B8CC",
            fontSize: "13px",
          }}
        >
          {isAdmin
            ? "Select a customer to view their transactions."
            : "Your transaction information is unavailable."}
        </div>
      ) : recentTransfers.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "22px 10px",
            color: "#A6B8CC",
            fontSize: "13px",
          }}
        >
          No transactions available yet.
        </div>
      ) : (
        <div>
          {recentTransfers.map((transfer, index) => {
            const statusStyle = getStatusStyle(transfer.status);

            return (
              <div
                key={transfer.id}
                onClick={() => onSelectTransfer?.(transfer)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                  padding: "16px 4px",
                  borderBottom:
                    index !== recentTransfers.length - 1
                      ? "1px solid rgba(255,255,255,0.07)"
                      : "none",
                  cursor: onSelectTransfer ? "pointer" : "default",
                }}
              >
                {/* Left side */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    minWidth: 0,
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "13px",
                      background: "rgba(212,175,55,0.09)",
                      border: "1px solid rgba(212,175,55,0.14)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "#D4AF37",
                      fontSize: "17px",
                    }}
                  >
                    ↗
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <strong
                      style={{
                        display: "block",
                        color: "#F2F5FA",
                        fontSize: "13px",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {transfer.recipientName || "Transfer"}
                    </strong>

                    <span
                      style={{
                        display: "block",
                        color: "#8FA5BF",
                        fontSize: "11px",
                        marginTop: "5px",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {transfer.bankName || "Bank"} · {formatDate(transfer.createdAt)}
                    </span>
                  </div>
                </div>

                {/* Right side */}
                <div
                  style={{
                    textAlign: "right",
                    flexShrink: 0,
                  }}
                >
                  <strong
                    style={{
                      display: "block",
                      color: "#F4F7FB",
                      fontSize: "13px",
                    }}
                  >
                    {formatAmount(transfer.amount)}
                  </strong>

                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "7px",
                      padding: "4px 8px",
                      borderRadius: "20px",
                      fontSize: "9px",
                      fontWeight: "700",
                      letterSpacing: "0.5px",
                      textTransform: "uppercase",
                      color: statusStyle.color,
                      background: statusStyle.background,
                      border: `1px solid ${statusStyle.border}`,
                    }}
                  >
                     {transfer.status || "Pending"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <div
        style={{
          marginTop: "14px",
          paddingTop: "12px",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          textAlign: "center",
          color: "#758CA8",
          fontSize: "9px",
          letterSpacing: "1px",
        }}
      >
        ROYAL BANK ·  ACTIVITY
      </div>
    </div>
  );
}

export default RecentTransactions;
