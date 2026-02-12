import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import SummaryCard from "../components/SummaryCard";
import NotificationBanner from "../components/NotificationBanner";
import SalesStatistics from "../components/SalesStatistics";
import GrowthStatistics from "../components/GrowthStatistics";

// Summary data
const summaryData = [
  { title: "Total Properties", value: "5,569", change: "-1k", isPositive: false },
  { title: "Total Rent", value: "569", change: "+2.7k", isPositive: true },
  { title: "Total Sale", value: "5,000", change: "+5k", isPositive: true },
  { title: "Total Revenue", value: "5,000", change: "+5k", isPositive: true },
];

const  Dashboard = ()=> {
  return (
    <>
      <Sidebar />
      <div style={{ marginLeft: "150px" }}>
        <TopNavbar />

        <Container fluid className="bg-light min-vh-100 p-4">
          <Row className="mb-4 justify-content-center">
            {summaryData.map((item, i) => ( 
              <Col xs={12} sm={6} md={3} key={i} className="d-flex justify-content-center mb-3">
                <SummaryCard {...item} />
              </Col>
            ))}
          </Row>

          <NotificationBanner />

          <Row>
            <Col md={8}>
              <SalesStatistics />
            </Col>
            <Col md={4}>
              <GrowthStatistics />
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default Dashboard