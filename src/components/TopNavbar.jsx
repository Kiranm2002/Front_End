import React from "react";
import { Navbar, Container, Form, FormControl, Button, Dropdown } from "react-bootstrap";
import { FaSearch, FaDownload } from "react-icons/fa";
import html2canvas from 'html2canvas'
import SearchBox from "./SearchBox";

const TopNavbar = () => {
      const salesData = [
          { month: "Jan", sales: 50000, profit: 10000, cost: 12000 },
          { month: "Feb", sales: 60000, profit: 15000, cost: 14000 },
          { month: "Mar", sales: 70000, profit: 20000, cost: 11000 },
          { month: "Apr", sales: 65000, profit: 17000, cost: 12000 },
          { month: "May", sales: 62000, profit: 16000, cost: 13000 },
        ];
      
      const downloadImage = async(type)=>{
          const element = document.getElementById('sales-statistics');
          if(!element){
            alert('sales chart not found');
            return
          }

          const canvas =await html2canvas(element,{scale:2})
          const link = document.createElement('a')
          link.download = `sales-statistics.${type}`;
          link.href = canvas.toDataURL(`image/${type}`);
          link.click();
      }

      const downloadCSV = () => {
        const headers = Object.keys(salesData[0]).join(",");
        const rows = salesData
          .map(item => Object.values(item).join(","))
          .join("\n");

        const csv = `${headers}\n${rows}`;
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "sales-data.csv";
        link.click();
      };



  return (
    <Navbar
      bg="light"
      expand="lg"
      style={{
        height: "60px",
        padding: "0 1.5rem",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Container fluid style={{ paddingLeft: 0, paddingRight: 0, alignItems: "center" }}>
        {/* Left side: Overview */}
        <Navbar.Brand
          href="#"
          style={{ fontWeight: "600", fontSize: "1.3rem", color: "#333" }}
        >
          Overview
        </Navbar.Brand>

        {/* Right side: Search + Date + Export */}
        <div className="d-flex ms-auto align-items-center gap-2">
          {/* Search bar */}
          <SearchBox/>

          {/* Date selector dropdown */}
          <Dropdown>
            <Dropdown.Toggle variant="outline-secondary" size="sm">
              Feb 1 - March 1, 2026 
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item>Last 7 Days</Dropdown.Item>
              <Dropdown.Item>Last 30 Days</Dropdown.Item>
              <Dropdown.Item>Last Year</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          {/* Export report button */}
          <Dropdown align="end">
            <Dropdown.Toggle variant="primary" size="sm" className="d-flex align-items-center">
              <FaDownload className="me-1"/>Export Report
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={()=>downloadImage('png')}>Export as PNG</Dropdown.Item>
              <Dropdown.Item onClick={()=>downloadImage('jpeg')}>Export as JPG</Dropdown.Item>
              <Dropdown.Divider/>
              <Dropdown.Item onClick={downloadCSV}>Export as CSV</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </Container>
    </Navbar>
  );
}


export default TopNavbar