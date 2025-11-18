# Flight Search API

This project provides an API to search for flights based on departure time range, maximum duration, and preferred carrier.  
It also allows storing the user's selected flight in a database.

---

## How to run the project

Install dependencies:

```bash
npm install
```

Start the API:

```bash
npm run dev
```

For run the tests:

```bash
npm run test
```

Endpoints:

| Method | Endpoint                 | Description                 |
| ------ | ------------------------ | --------------------------- |
| `GET`  | `/api/flights/search`    | Search flights with filters |
| `POST` | `/api/flights/selection` | Save a selected flight      |
