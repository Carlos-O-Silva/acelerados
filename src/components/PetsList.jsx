import React from "react";
import { Row, Col } from "react-bootstrap";
import PetCard from "./PetCard";

function PetsList() {
  const pets = [
    { 
      name: "Rex", 
      age: "3 anos e 2 meses", 
      gender: "M", 
      vaccine: "12/06/2023", 
      status: "ok", 
      image: "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=400&q=80" 
    },
    { 
      name: "Luna", 
      age: "1 ano e 5 meses", 
      gender: "F", 
      vaccine: "Venceu há 5 dias", 
      status: "pendente", 
      image: "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=400&q=80" 
    },
    { 
      name: "Max", 
      age: "6 meses", 
      gender: "M", 
      vaccine: "28/05/2023", 
      status: "ok", 
      image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=400&q=80" 
    }
  ];

  return (
    <div>
      <h5 className="mb-3">🐶 Meus Amigos de Quatro Patas</h5>
      <Row>
        {pets.map((pet, i) => (
          <Col md={4} key={i}>
            <PetCard {...pet} />
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default PetsList;
