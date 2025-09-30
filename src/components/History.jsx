import React from "react";
import { Card, ListGroup } from "react-bootstrap";

function History() {
  return (
    <Card className="shadow-sm mb-3">
      <Card.Header>📖 Histórico Recente</Card.Header>
      <ListGroup variant="flush">
        <ListGroup.Item>Visita ao Veterinário - Rex (26/04/2023)</ListGroup.Item>
        <ListGroup.Item>Vacina Atualizada - Luna (12/03/2023)</ListGroup.Item>
        <ListGroup.Item>Adoção - Bem-vindo Max!</ListGroup.Item>
      </ListGroup>
    </Card>
  );
}

export default History;
