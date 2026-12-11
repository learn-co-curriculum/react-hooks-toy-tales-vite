# Toy Tales

A React application for managing a list of toys. It connects a React front end to a json-server back end and supports full CRUD functionality.

![Toy Tales screenshot](./toy-tales.png)

## Features

- View all toys when the page loads (GET)
- Add a new toy using the form (POST); new toys start with 0 likes
- Like a toy to increase its likes (PATCH)
- Donate a toy to remove it from the list (DELETE)

## Technologies

- React (useState, useEffect)
- Vite
- json-server
- Vitest and React Testing Library

## Installation

1. Fork and clone this repository.
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

Run the back end in one terminal:

```bash
npm run server
```

Run the React app in a second terminal:

```bash
npm run dev
```

Then open http://localhost:5173 in your browser. The API runs at http://localhost:3001/toys.

## Running the tests

```bash
npm run test
```

## API endpoints

| Method | Endpoint     | Purpose                  |
| ------ | ------------ | ------------------------ |
| GET    | `/toys`      | Get all toys             |
| POST   | `/toys`      | Create a new toy         |
| PATCH  | `/toys/:id`  | Update a toy's likes     |
| DELETE | `/toys/:id`  | Delete (donate) a toy    |