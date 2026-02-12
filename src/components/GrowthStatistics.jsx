import React from "react";
import { Card } from "react-bootstrap";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const growthData = [
  { quarter: "Q1", sale: 37000, rent: 43000 },
  { quarter: "Q2", sale: 100000, rent: 86000 },
  { quarter: "Q3", sale: 42000, rent: 28000 },
  { quarter: "Q4", sale: 43000, rent: 32000 },
];

const GrowthStatistics = () =>{
  return (
    <Card className="shadow-none border-0" style={{ minWidth: "320px" }}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <Card.Title className="fw-bold text-dark">Total Revenue</Card.Title>
          <span className="badge bg-primary">Yearly</span>
        </div>

        <h2 className="fw-bold">$732,629</h2>

        <BarChart width={280} height={200} data={growthData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <XAxis dataKey="quarter" stroke="#7f8c8d" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="sale" fill="#C0392B" />
          <Bar dataKey="rent" fill="#F39C12" />
        </BarChart>
      </Card.Body>
    </Card>
  );
}

export default GrowthStatistics
