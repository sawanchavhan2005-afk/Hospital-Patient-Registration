import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    disease: "",
    doctor: "",
  });

  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addPatient = () => {
    if (
      !form.name ||
      !form.age ||
      !form.gender ||
      !form.phone ||
      !form.disease ||
      !form.doctor
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editIndex !== null) {
      const updated = [...patients];
      updated[editIndex] = form;
      setPatients(updated);
      setEditIndex(null);
    } else {
      setPatients([...patients, form]);
    }

    setForm({
      name: "",
      age: "",
      gender: "",
      phone: "",
      disease: "",
      doctor: "",
    });
  };

  const deletePatient = (index) => {
    const data = [...patients];
    data.splice(index, 1);
    setPatients(data);
  };

  const editPatient = (index) => {
    setForm(patients[index]);
    setEditIndex(index);
  };

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
        background: "#f4f6f8",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#0d6efd",
        }}
      >
        Hospital Patient Registration
      </h1>

      <div
        style={{
          maxWidth: "500px",
          margin: "20px auto",
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
        }}
      >
        <input
          name="name"
          placeholder="Patient Name"
          value={form.name}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          style={inputStyle}
        />

        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="disease"
          placeholder="Disease"
          value={form.disease}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="doctor"
          placeholder="Doctor Name"
          value={form.doctor}
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          onClick={addPatient}
          style={{
            width: "100%",
            padding: "12px",
            background: "#0d6efd",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {editIndex !== null ? "Update Patient" : "Register Patient"}
        </button>
      </div>

      <h2 style={{ textAlign: "center" }}>Registered Patients</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "20px",
        }}
      >
        {patients.map((p, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              padding: "15px",
              borderRadius: "10px",
              boxShadow: "0 0 8px rgba(0,0,0,0.2)",
            }}
          >
            <h3>{p.name}</h3>

            <p>
              <b>Age:</b> {p.age}
            </p>

            <p>
              <b>Gender:</b> {p.gender}
            </p>

            <p>
              <b>Phone:</b> {p.phone}
            </p>

            <p>
              <b>Disease:</b> {p.disease}
            </p>

            <p>
              <b>Doctor:</b> {p.doctor}
            </p>

            <button
              onClick={() => editPatient(index)}
              style={{
                marginRight: "10px",
                background: "green",
                color: "#fff",
                border: "none",
                padding: "8px 15px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Edit
            </button>

            <button
              onClick={() => deletePatient(index)}
              style={{
                background: "red",
                color: "#fff",
                border: "none",
                padding: "8px 15px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "15px",
};
