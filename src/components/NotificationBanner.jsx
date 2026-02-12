import React from "react";
import { Card, Button } from "react-bootstrap";

const NotificationBanner = () =>{
  return (
    <Card bg="light" className="mb-4 shadow-sm " style={{ borderLeft: "4px solid #007BFF" }}>
      <Card.Body className="d-flex justify-content-between align-items-center">
        <div>
          <div className="fw-semibold text-dark">
            74 Tenant has been submitted recently, please check it out!
          </div>
          <small className="text-secondary">
            There are some issues found, review and approve.
          </small>
        </div>
        <Button variant="primary" className="fw-semibold">
          Review Listings
        </Button>
      </Card.Body>
    </Card>
  );
}

export default NotificationBanner