import React, { useState } from "react";
import { Form, FormControl, Button, ListGroup, Modal } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import SalesStatistics from "./SalesStatistics";
import GrowthStatistics from "./GrowthStatistics";

const SearchBox = () => {
  const [searchText, setSearchText] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const suggestions = [
    { id: "sales", label: "Sales Statistics" },
    { id: "revenue", label: "Total Revenue" }
  ];

  const filteredSuggestions = suggestions.filter(item =>
    item.label.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleSelect = (item) => {
    setSelectedItem(item.id);
    setShowModal(true);
    setShowSuggestions(false);
    setSearchText("");
  };

  const renderModalContent = () => {
    if (selectedItem === "sales") {
      return <SalesStatistics/>
    }
    if (selectedItem === "revenue") {
      return <GrowthStatistics/>
    }
    return null;
  };

  return (
    <>
      <Form className="d-flex position-relative" style={{ maxWidth: 250 }}>
        <FormControl
          type="search"
          size="sm"
          placeholder="Search..."
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
        />
        <Button variant="outline-primary" size="sm" className="ms-2">
          <FaSearch />
        </Button>

        {showSuggestions && searchText && (
          <ListGroup
            className="position-absolute w-100 mt-1 shadow"
            style={{ zIndex: 2000, top: "100%" }}
          >
            {filteredSuggestions.length ? (
              filteredSuggestions.map(item => (
                <ListGroup.Item
                  key={item.id}
                  action
                  onClick={() => handleSelect(item)}
                >
                  {item.label}
                </ListGroup.Item>
              ))
            ) : (
              <ListGroup.Item disabled>No results</ListGroup.Item>
            )}
          </ListGroup>
        )}
      </Form>

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
        <Modal.Header closeButton>
          {/* <Modal.Title>
            {selectedItem === "sales" ? "Sales Statistics" : "Total Revenue"}
          </Modal.Title> */}
        </Modal.Header>
        <Modal.Body>{renderModalContent()}</Modal.Body>
      </Modal>
    </>
  );
};

export default SearchBox;
