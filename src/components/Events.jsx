import React from "react";
import { Card, ListGroup, Badge } from "react-bootstrap";

function Events() {
  return (
    <Card className="shadow-sm events-card">
      <Card.Header>📅 Próximos Eventos</Card.Header>
      <ListGroup variant="flush">
        <ListGroup.Item>
          <Badge bg="warning" text="dark" className="me-2">
            Amanhã
          </Badge>
          Consulta Veterinária - Rex (10:30) - Dr. Almeida
        </ListGroup.Item>
        <ListGroup.Item>
          <Badge bg="danger" className="me-2">
            Urgente
          </Badge>
          Vacinação - Luna (Agendar hoje)
        </ListGroup.Item>
        <ListGroup.Item>
          <Badge bg="secondary" className="me-2">
            Hoje
          </Badge>
          Banho e Tosa - Max (14:00) - Pet Shop Cãolístico
        </ListGroup.Item>
        <ListGroup.Item>
          <Badge bg="info" className="me-2">
            Próxima semana
          </Badge>
          Aniversário - Rex (15/05/2023)
        </ListGroup.Item>
      </ListGroup>
    </Card>
  );
}

export default Events;
