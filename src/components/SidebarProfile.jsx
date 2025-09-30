import React from "react";
import { Card, ListGroup } from "react-bootstrap";
import { EnvelopeFill, TelephoneFill, GeoAltFill } from "react-bootstrap-icons";

function SidebarProfile() {
  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body className="text-center">
        <img
          src="https://via.placeholder.com/120"
          alt="Perfil"
          className="profile-img"
        />
        <h5 className="mt-2 mb-0">Carlos Silva</h5>
        <p className="text-muted">Cuidador Dedicado</p>
      </Card.Body>

      <ListGroup variant="flush">
        <ListGroup.Item className="d-flex align-items-center">
          <EnvelopeFill className="me-2 text-secondary" />
          carlos.silva@email.com
        </ListGroup.Item>
        <ListGroup.Item className="d-flex align-items-center">
          <TelephoneFill className="me-2 text-secondary" />
          (11) 98765-4321
        </ListGroup.Item>
        <ListGroup.Item className="d-flex align-items-center">
          <GeoAltFill className="me-2 text-secondary" />
          São Paulo, SP
        </ListGroup.Item>
      </ListGroup>
    </Card>
  );
}

export default SidebarProfile;
