import React, { useState } from "react";
import { FaHome, FaBuilding, FaFileAlt, FaUser, FaCog } from "react-icons/fa";

const sidebarItems = [
  { icon: <FaHome />, label: "Home" },
  { icon: <FaBuilding />, label: "Properties" },
  { icon: <FaFileAlt />, label: "Documents" },
  { icon: <FaUser />, label: "Users" },
  { icon: <FaCog />, label: "Settings" },
];

const Sidebar = () =>{
  const [active, setActive] = useState("Home");

  return (
    <div
      style={{
        width: "150px",
        height: "100vh",
        backgroundColor: "#1F2A38",
        color: "#ECF0F1",
        display: "flex",
        flexDirection: "column",
        paddingTop: "2rem",
        position: "fixed",
        left: 0,
        top: 0,
        boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          fontSize: "1.5rem",
          fontWeight: "bolder",
          padding: "0 1rem",
          marginBottom: "2rem",
        }}
      >
        Dashboard
      </div>

      {sidebarItems.map((item) => (
        <div
          key={item.label}
          onClick={() => setActive(item.label)}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "0.8rem 1rem",
            marginBottom: "0.5rem",
            borderRadius: "8px",
            cursor: "pointer",
            backgroundColor: active === item.label ? "#2980B9" : "transparent",
            transition: "0.2s",
          }}
        >
          <div style={{ fontSize: "1.4rem", marginRight: "1rem" }}>{item.icon}</div>
          <div style={{ fontWeight: active === item.label ? "600" : "400" }}>{item.label}</div>
        </div>
      ))}
    </div>
  );
}

export default Sidebar
