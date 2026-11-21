
import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import { BankContext } from "../context/BankContext";

function AccountSummary() {
  const { t } = useTranslation();
  const { selectedCustomer } = useContext(BankContext);

  const customerData = selectedCustomer;
  const customer = customerData?.customer || {};
  const account = customerData?.account || {};

  const currencyOptions = {
    GBP: "GBP (£)",
    USD: "USD ($)",
    EUR: "EUR (€)",
    CAD: "CAD (C$)",
    AUD: "AUD (A$)",
  };

  const rawCurrency = account.currency || customer.currency || "GBP";

  const selectedCurrency =
    currencyOptions[rawCurrency] ||
    (rawCurrency.includes?.("(") ? rawCurrency : "GBP (£)");

  const accountNumber =
    account.accountNumber || customer.accountNumber || "—";

  const maskedAccountNumber = accountNumber.replace(
    /(\d{4})$/,
    "****$1"
  );

  const sortCode =
    account.sortCode || customer.sortCode || "—";

  const iban =
    account.iban || customer.iban || "Not provided";

  if (!customerData) {
    return (
      <div
        style={{
          background: "#0D1B2E",
          border: "1px solid rgba(212,175,55,0.15)",
          borderRadius: "20px",
          padding: "22px",
          marginTop: "24px",
          color: "#B8C6D8",
        }}
      >
        Account details are unavailable.
      </div>
    );
  }

  const labelStyle = {
    fontSize: "10px",
    letterSpacing: "1.7px",
    color: "#91A8C4",
    textTransform: "uppercase",
    fontWeight: "600",
  };

  const valueStyle = {
    margin: "8px 0 0",
    fontSize: "15px",
    color: "#F4F7FC",
    fontWeight: "600",
    overflowWrap: "anywhere",
  };

  const detailBoxStyle = {
    background: "rgba(255,255,255,0.035)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "14px",
    padding: "15px",
    minWidth: "0",
  };

  return (
    <div
      style={{
        background: "linear-gradient(145deg, #0B1C32, #102B49)",
        border: "1px solid rgba(212,175,55,0.2)",
        borderRadius: "22px",
        padding: "20px",
        marginTop: "24px",
        boxShadow: "0 12px 30px rgba(3,15,30,0.15)",
        color: "#fff",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <div>
          <h3
            style={{
              margin: 0,
              fontSize: "18px",
              color: "#FFFFFF",
            }}
          >
            {t("accountSummary")}
          </h3>

          <p
            style={{
              margin: "6px 0 0",
              fontSize: "11px",
              color: "#93A9C3",
            }}
          >
            Account information
          </p>
        </div>

        <div
          style={{
            fontSize: "9px",
            letterSpacing: "1.2px",
            color: "#D4AF37",
            border: "1px solid rgba(212,175,55,0.3)",
            padding: "7px 9px",
            borderRadius: "20px",
            whiteSpace: "nowrap",
            fontWeight: "700",
          }}
        >
           ACCOUNT
        </div>
      </div>

      {/* Sort Code and Currency */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "12px",
        }}
      >
        <div style={detailBoxStyle}>
          <div style={labelStyle}>{t("sortCode")}</div>
          <div style={valueStyle}>{sortCode}</div>
        </div>

        <div style={detailBoxStyle}>
          <div style={labelStyle}>{t("currency")}</div>
          <div style={valueStyle}>{selectedCurrency}</div>
        </div>
      </div>

      {/* IBAN */}
      <div style={{ ...detailBoxStyle, marginTop: "12px" }}>
        <div style={labelStyle}>IBAN</div>
        <div
          style={{
            ...valueStyle,
            fontSize: "14px",
            letterSpacing: "0.5px",
          }}
        >
          {iban}
        </div>
      </div>

      {/* Account Number */}
      <div style={{ ...detailBoxStyle, marginTop: "12px" }}>
        <div style={labelStyle}>{t("number")}</div>
        <div
          style={{
            ...valueStyle,
            letterSpacing: "1.5px",
            fontSize: "16px",
          }}
        >
          {maskedAccountNumber}
        </div>
      </div>

      {/* Prototype notice */}
      <div
        style={{
          marginTop: "18px",
          paddingTop: "12px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          fontSize: "9px",
          letterSpacing: "1.1px",
          color: "#8299B2",
          textAlign: "center",
        }}
      >
        ACCOUNT INFORMATION
      </div>
    </div>
  );
}

export default AccountSummary;
