import React from "react";
import { Card, Row, Col, Dropdown, ButtonGroup } from "react-bootstrap";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";

const salesData = [
  { month: "Jan", sales: 50000, profit: 10000, cost: 12000 },
  { month: "Feb", sales: 60000, profit: 15000, cost: 14000 },
  { month: "Mar", sales: 70000, profit: 20000, cost: 11000 },
  { month: "Apr", sales: 65000, profit: 17000, cost: 12000 },
  { month: "May", sales: 62000, profit: 16000, cost: 13000 },
];

const SalesStatistics = () =>{
  return (
    <Card className="shadow-none flex-grow-1 me-3 border-0">
      <Card.Body>
        <div id="sales-statistics">
        <div className="d-flex justify-content-between align-items-center mb-3" >
          <Card.Title className="fw-bold text-dark">Sales Statistics</Card.Title>
          <Dropdown >
            <Dropdown.Toggle variant="outline-secondary" size="sm">
              Last months
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item>Last months</Dropdown.Item>
              <Dropdown.Item>Last year</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>

        <LineChart width={700} height={250} data={salesData}>
          <XAxis dataKey="month" stroke="#7f8c8d" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="sales" stroke="#2980B9" strokeWidth={2} />
          <Line type="monotone" dataKey="profit" stroke="#27AE60" strokeWidth={2} />
          <Line type="monotone" dataKey="cost" stroke="#C0392B" strokeWidth={2} />
        </LineChart>
        

        <Row className="mt-4 text-center text-secondary fw-semibold">
          <Col>Total Sales<br /><span className="text-primary fs-5">$32,372</span><br /><span className="text-success fs-6">+3.05 ↑</span></Col>
          <Col>Total Profit<br /><span className="text-success fs-5">$10,000</span><br /><span className="text-success fs-6">+3.05 ↑</span></Col>
          <Col>Total Cost<br /><span className="text-danger fs-5">$12,372</span><br /><span className="text-danger fs-6">-1.05 ↓</span></Col>
        </Row>
        </div>
        
      </Card.Body>
    </Card>
  );
}

export default SalesStatistics 