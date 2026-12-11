
import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [toys, setToys] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/toys")
      .then((response) => response.json())
      .then((data) => {
        setToys((currentToys) => {
          const fetchedIds = data.map((toy) => toy.id);

          const newlyAddedToys = currentToys.filter(
            (toy) => !fetchedIds.includes(toy.id)
          );

          return [...data, ...newlyAddedToys];
        });
      });
  }, []);

  async function handleAddToy(newToy) {
    const response = await fetch("http://localhost:3001/toys", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...newToy,
        likes: 0,
      }),
    });

    const createdToy = await response.json();

    setToys((currentToys) => [...currentToys, createdToy]);
  }

  async function handleLikeToy(toy) {
    const response = await fetch(
      `http://localhost:3001/toys/${toy.id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          likes: toy.likes + 1,
        }),
      }
    );

    const updatedToy = await response.json();

    setToys((currentToys) =>
      currentToys.map((currentToy) =>
        currentToy.id === updatedToy.id ? updatedToy : currentToy
      )
    );
  }

  async function handleDeleteToy(id) {
    await fetch(`http://localhost:3001/toys/${id}`, {
      method: "DELETE",
    });

    setToys((currentToys) =>
      currentToys.filter((toy) => toy.id !== id)
    );
  }

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}

      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>

      <ToyContainer
        toys={toys}
        onDeleteToy={handleDeleteToy}
        onLikeToy={handleLikeToy}
      />
    </>
  );
}

export default App;
