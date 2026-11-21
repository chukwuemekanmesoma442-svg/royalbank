
import React, { useContext, useState, useEffect } from "react";
import {
  doc,
  setDoc,
  serverTimestamp,
  deleteDoc,
  collection,
} from "firebase/firestore";

import { BankContext } from "../context/BankContext";
import { db } from "../firebase";

// Reusable field component
function Field({ label, children }) {
  return (
    <label style={{ display: "block", fontSize: "14px", marginBottom: "8px" }}>
      {label}
      {children}
    </label>
  );
}

// Compress customer photo before saving
function compressProfilePhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Please select a valid image."));
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      reject(new Error("Please choose an image smaller than 10MB."));
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = 400;

        let width = image.width;
        let height = image.height;

        if (width > height && width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        } else if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, width, height);

        const photo = canvas.toDataURL("image/jpeg", 0.7);

        if (photo.length > 450000) {
          reject(new Error("Image is still too large. Choose another photo."));
          return;
        }

        resolve(photo);
      };

      image.onerror = () => reject(new Error("Unable to load image."));
      image.src = event.target.result;
    };

    reader.onerror = () => reject(new Error("Unable to read image."));
    reader.readAsDataURL(file);
  });
}

function CustomerManager() {
  const {
    customers = [],
    saveCustomer,
    selectedCustomerId,
    selectCustomer,
  } = useContext(BankContext);

  const [selectedId, setSelectedId] = useState(selectedCustomerId || "");

  // Personal information
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  // Profile photo
  const [profilePhoto, setProfilePhoto] = useState("");
  const [photoLoading, setPhotoLoading] = useState(false);

  // Address
  const [houseAddress, setHouseAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [postalCode, setPostalCode] = useState("");

  // Demo account information
  const [accountNumber, setAccountNumber] = useState("");
  const [sortCode, setSortCode] = useState("");
  const [accountType, setAccountType] = useState("Personal Current Account");
  const [currency, setCurrency] = useState("GBP");
  const [balance, setBalance] = useState("");
  const [status, setStatus] = useState("Active");

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setSelectedId(selectedCustomerId || "");
  }, [selectedCustomerId]);

  function resetForm() {
    setName("");
    setGender("");
    setEmail("");
    setPhone("");
    setWhatsapp("");

    setProfilePhoto("");
    setPhotoLoading(false);

    setHouseAddress("");
    setCity("");
    setState("");
    setCountry("");
    setPostalCode("");

    setAccountNumber("");
    setSortCode("");
    setAccountType("Personal Current Account");
    setCurrency("GBP");
    setBalance("");
    setStatus("Active");
  }

  async function handlePhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setPhotoLoading(true);
      const compressed = await compressProfilePhoto(file);
      setProfilePhoto(compressed);
    } catch (error) {
      alert(error.message);
    } finally {
      setPhotoLoading(false);
      e.target.value = "";
    }
  }

  function removeProfilePhoto() {
    setProfilePhoto("");
  }

  function selectCustomerRecord(id) {
    setSelectedId(id);
    selectCustomer(id);

    const customer = customers.find((item) => item.id === id);

    if (!customer) {
      resetForm();
      return;
    }

    const personal = customer.customer || {};
    const account = customer.account || {};

    setName(personal.name || "");
    setGender(personal.gender || "");
    setEmail(customer.email || "");
    setPhone(personal.phone || "");
    setWhatsapp(personal.whatsapp || "");

    setProfilePhoto(personal.profilePhoto || "");

    setHouseAddress(personal.houseAddress || "");
    setCity(personal.city || "");
    setState(personal.state || "");
    setCountry(personal.country || "");
    setPostalCode(personal.postalCode || "");

    setAccountNumber(account.accountNumber || "");
    setSortCode(account.sortCode || "");
    setAccountType(account.accountType || "Personal Current Account");
    setCurrency(account.currency || "GBP");
    setBalance(account.balance ?? "");
    setStatus(account.status || "Active");
  }

  function newCustomer() {
    setSelectedId("");
    selectCustomer("");
    resetForm();
  }

  // Save demo customer profile
  async function handleSave() {
    if (!name.trim() || !email.trim() || !accountNumber.trim()) {
      alert("Please enter the name, email and demo account number.");
      return;
    }

    try {
      setSaving(true);

      let customerId = selectedId;

      if (!customerId) {
        customerId = doc(
          collection(db, "bank", "royalbank", "customers")
        ).id;
      }

      const profile = {
        customer: {
          name: name.trim(),
          gender: gender.trim(),
          phone: phone.trim(),
          whatsapp: whatsapp.trim(),
          profilePhoto,
          houseAddress: houseAddress.trim(),
          city: city.trim(),
          state: state.trim(),
          country: country.trim(),
          postalCode: postalCode.trim(),
        },

        email: email.trim().toLowerCase(),

        account: {
          accountNumber: accountNumber.trim(),
          sortCode: sortCode.trim(),
          accountType,
          balance: Number(balance) || 0,
          status,
          currency,
        },

        card: {
          type: "Demo card",
          expiry: "",
          status: "Demo",
        },

        notifications: [],
        recentTransactions: [],
        demo: true,
        updatedAt: serverTimestamp(),
      };

      if (!selectedId) {
        profile.createdAt = serverTimestamp();
      }

      await setDoc(
        doc(db, "bank", "royalbank", "customers", customerId),
        profile,
        { merge: true }
      );

      if (saveCustomer) {
        await saveCustomer(customerId, profile);
      }

      setSelectedId(customerId);
      selectCustomer(customerId);

      alert(
        selectedId
          ? "Demo customer profile updated successfully."
          : "Demo customer profile created successfully."
      );
    } catch (error) {
      console.error("Customer save error:", error);
      alert("Unable to save profile: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  // Delete demo profile
  async function handleDeleteCustomer() {
    if (!selectedId) {
      alert("Select a customer first.");
      return;
    }

    const confirmed = window.confirm(
      "Delete this demo customer profile?"
    );

    if (!confirmed) return;

    try {
      setSaving(true);

      await deleteDoc(
        doc(db, "bank", "royalbank", "customers", selectedId)
      );

      setSelectedId("");
      selectCustomer("");
      resetForm();

      alert("Demo customer profile deleted.");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete profile: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  // Styles
  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "6px",
    marginBottom: "14px",
    boxSizing: "border-box",
    border: "1px solid #526477",
    borderRadius: "6px",
    background: "#123B65",
    color: "#FFFFFF",
  };

  const buttonStyle = {
    padding: "12px 16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    background: "#D4AF37",
    color: "#071B36",
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    background: "#18558A",
    color: "#FFFFFF",
    border: "1px solid #D4AF37",
  };

  const sectionStyle = {
    border: "1px solid rgba(212,175,55,0.3)",
    borderRadius: "10px",
    padding: "16px",
    marginTop: "22px",
    background: "#0B2542",
  };

  const sectionTitleStyle = {
    color: "#D4AF37",
    marginTop: 0,
    marginBottom: "18px",
  };

  return (
    <div
      style={{
        padding: "22px",
        marginBottom: "25px",
        background: "#071B36",
        color: "white",
        borderRadius: "12px",
      }}
    >
      <h2>Customer Management</h2>

      <p style={{ color: "#D4AF37" }}>
        DEMO ENVIRONMENT — Fictional test profiles only.
      </p>

      {/* SELECT CUSTOMER */}
      <Field label="Select Customer">
        <select
          value={selectedId}
          onChange={(e) => selectCustomerRecord(e.target.value)}
          style={inputStyle}
        >
          <option value="">Create a new customer</option>

          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.customer?.name || customer.id}
            </option>
          ))}
        </select>
      </Field>

      <button type="button" onClick={newCustomer} style={buttonStyle}>
        + New Customer
      </button>

      <hr style={{ margin: "22px 0", borderColor: "#526477" }} />

      {/* PERSONAL INFORMATION */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>PERSONAL INFORMATION</h3>

        {/* PROFILE PHOTO */}
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <div
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              border: "3px solid #D4AF37",
              margin: "0 auto 14px",
              overflow: "hidden",
              background: "#123B65",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {profilePhoto ? (
              <img
                src={profilePhoto}
                alt="Demo customer profile"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            ) : (
              <span style={{ fontSize: "55px" }}>👤</span>
            )}
          </div>

          <p style={{ color: "#D5E2F0", fontSize: "13px" }}>
            Customer Profile Photo
          </p>

          <label
            style={{
              ...secondaryButtonStyle,
              display: "inline-block",
              margin: "5px",
            }}
          >
            {photoLoading ? "Processing photo..." : "Upload Photo"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoChange}
              disabled={photoLoading}
              style={{ display: "none" }}
            />
          </label>

          {profilePhoto && (
            <button
              type="button"
              onClick={removeProfilePhoto}
              style={{
                ...secondaryButtonStyle,
                background: "#8B2635",
                margin: "5px",
              }}
            >
              Remove Photo
            </button>
          )}
        </div>

        <Field label="Customer Full Name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />
        </Field>

        <Field label="Gender">
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            style={inputStyle}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </Field>

        <Field label="Email Address">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />
        </Field>

        <Field label="Phone Number">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234..."
            style={inputStyle}
          />
        </Field>

        <Field label="WhatsApp Number">
          <input
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="+234..."
            style={inputStyle}
          />
        </Field>
      </div>

      {/* RESIDENTIAL ADDRESS */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>RESIDENTIAL ADDRESS</h3>

        <Field label="House Address">
          <textarea
            value={houseAddress}
            onChange={(e) => setHouseAddress(e.target.value)}
            placeholder="House number, street and area"
            rows={3}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </Field>

        <Field label="City">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={inputStyle}
          />
        </Field>

        <Field label="State / Province">
          <input
            value={state}
            onChange={(e) => setState(e.target.value)}
            style={inputStyle}
          />
        </Field>

        <Field label="Country">
          <input
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            style={inputStyle}
          />
        </Field>

        <Field label="Postal Code">
          <input
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            style={inputStyle}
          />
        </Field>
      </div>

      {/* DEMO ACCOUNT INFORMATION */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>DEMO ACCOUNT INFORMATION</h3>

        <Field label="Demo Account Number">
          <input
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            style={inputStyle}
          />
        </Field>

        <Field label="Demo Sort Code">
          <input
            value={sortCode}
            onChange={(e) => setSortCode(e.target.value)}
            style={inputStyle}
          />
        </Field>

        <Field label="Demo Account Type">
          <select
            value={accountType}
            onChange={(e) => setAccountType(e.target.value)}
            style={inputStyle}
          >
            <option>Personal Current Account</option>
            <option>Personal Savings Account</option>
            <option>Business Current Account</option>
            <option>Business Savings Account</option>
          </select>
        </Field>

        <Field label="Demo Currency">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            style={inputStyle}
          >
            <option value="GBP">GBP - British Pound</option>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="NGN">NGN - Nigerian Naira</option>
            <option value="CAD">CAD - Canadian Dollar</option>
          </select>
        </Field>

        <Field label="Demo Balance">
          <input
            type="number"
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
            style={inputStyle}
          />
        </Field>

        <Field label="Demo Account Status">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={inputStyle}
          >
            <option>Active</option>
            <option>Dormant</option>
            <option>Restricted</option>
          </select>
        </Field>
      </div>

      {/* SAVE */}
      <button
        type="button"
        onClick={handleSave}
        disabled={saving || photoLoading}
        style={{
          ...buttonStyle,
          width: "100%",
          marginTop: "22px",
          opacity: saving || photoLoading ? 0.6 : 1,
        }}
      >
        {saving
          ? "Saving..."
          : selectedId
          ? "Update Demo Profile"
          : "Create Demo Profile"}
      </button>

      {/* DELETE */}
      {selectedId && (
        <button
          type="button"
          onClick={handleDeleteCustomer}
          disabled={saving}
          style={{
            width: "100%",
            marginTop: "14px",
            padding: "13px",
            background: "#B42318",
            color: "#FFFFFF",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Delete Demo Profile
        </button>
      )}

      <p style={{ marginTop: "18px" }}>
        Total demo customer records: {customers.length}
      </p>
    </div>
  );
}

export default CustomerManager;
