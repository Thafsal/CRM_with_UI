import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/customers")
      .then((r) => setCustomers(r.data));
  }, []);

  const add = async () => {
    if (!name.trim()) return;
    const r = await axios.post("http://localhost:5000/api/customers", {
      name,
      email: "a@b.com",
      phone: "123",
    });
    setCustomers([...customers, r.data]);
    setName("");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>CRM Customers</h2>

        <div style={styles.inputGroup}>
          <input
            style={styles.input}
            placeholder="Enter customer name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button style={styles.button} onClick={add}>
            Add
          </button>
        </div>

        <ul style={styles.list}>
          {customers.map((c) => (
            <li key={c._id} style={styles.listItem}>
              {c.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
    padding: "16px",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#ffffff",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "16px",
  },
  inputGroup: {
    display: "flex",
    gap: "8px",
    marginBottom: "16px",
    flexWrap: "wrap",
  },
  input: {
    flex: "1",
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    minWidth: "180px",
  },
  button: {
    padding: "10px 16px",
    borderRadius: "4px",
    border: "none",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    padding: "10px",
    borderBottom: "1px solid #eee",
  },
};
