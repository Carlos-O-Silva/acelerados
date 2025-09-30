import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Header from "./components/Header";
import SidebarProfile from "./components/SidebarProfile";
import PetsList from "./components/PetsList";
import History from "./components/History";
import Events from "./components/Events";
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/custom.css';



function App() {
  return (
    <Container fluid className="p-3">
      <Header />

      <Row className="mt-3">
        <Col md={3}>
          <SidebarProfile />
          <History />
        </Col>
        <Col md={9}>
          <PetsList />
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <Events />
        </Col>
      </Row>
    </Container>
  );
}

export default App;
