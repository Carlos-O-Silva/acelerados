import React from "react";
import { Navbar, Container } from "react-bootstrap";

function Header() {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm rounded p-2 mb-3">
      <Container>
        <Navbar.Brand className="fw-bold">
          🐾 PetCare Amigo
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
}

export default Header;
