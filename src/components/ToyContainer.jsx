import React from "react";
import ToyCard from "./ToyCard";

function ToyContainer({ toys, onDelete }) {
  function handleDelete(id) {
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "DELETE",
    }).then(() => {
      onDelete(id);
    });
  }
  return (
    <div id="toy-collection" data-testid="toy-collection">
      {toys.map((toy) => (
        <ToyCard 
        key={toy.id} 
        toy={toy} 
        onDelete={handleDelete} 
        />
      ))}
      </div>
  );
}

export default ToyContainer;
