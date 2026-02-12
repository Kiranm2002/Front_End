import React from "react";
import { Card } from "react-bootstrap";

 const SummaryCard = ({ title, value, change, isPositive }) =>{
  return (
    <Card className="shadow-sm mx-1" style={{ minWidth: "160px", border: "none", backgroundColor: "#FFFFFF" }}>
      <Card.Body className="text-center">
        <Card.Title className="text-secondary">{title}</Card.Title>
        <Card.Text className="display-6 fw-bold text-dark">{value}</Card.Text>
        <Card.Text className={`fw-semibold ${isPositive ? "text-success" : "text-danger"}`}>
          {isPositive ? "+" : "-"}{change} {isPositive ? "↑" : "↓"}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default SummaryCard