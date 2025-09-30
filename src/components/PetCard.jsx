import React from "react";
import { Card, Badge } from "react-bootstrap";

function PetCard({ name, age, gender, vaccine, status, image }) {
  return (
    <Card className="text-center shadow-sm pet-card mb-3">
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        className="pet-img"
      />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          {age} <br />
          {gender === "M" ? "♂ Macho" : "♀ Fêmea"} <br />
          <small>Próxima vacina: {vaccine}</small>
        </Card.Text>
        <Badge bg={status === "ok" ? "success" : "danger"}>
          {status === "ok" ? "Vacina em dia" : "Vacina pendente"}
        </Badge>
      </Card.Body>
    </Card>
  );
}

export default PetCard;
