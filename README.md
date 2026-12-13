# Product Management Dashboard

A full-stack product management application with a React frontend and FastAPI backend. It supports creating, viewing, searching, editing, and deleting products stored in PostgreSQL.

## Features

- View all products in a responsive dashboard table
- Search products by product ID or name
- Add products with ID, name, description, price, and quantity
- Edit existing product details
- Delete products with confirmation
- REST API with JSON request and response bodies
- Automatic creation of the database table and starter product records

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- Axios
- React Router
- CSS

### Backend

- FastAPI
- Pydantic
- SQLAlchemy
- psycopg2
- PostgreSQL
- Uvicorn

## Project Structure

```text
Product_Management_Dashboard/
|-- main.py                # FastAPI application and API routes
|-- models.py              # Pydantic request/response model
|-- database.py            # PostgreSQL connection and SQLAlchemy session
|-- database_models.py     # SQLAlchemy Product table model
|-- myenv/                 # Local Python virtual environment
`-- client/
    |-- src/
    |   |-- App.tsx        # Dashboard interface
    |   |-- services/      # Axios API functions
    |   `-- types/         # Shared frontend types
    |-- package.json
    `-- vite.config.ts
```

## Prerequisites

- Python 3.10 or newer
- Node.js 18 or newer
- npm
- PostgreSQL

## Database Setup

1. Start PostgreSQL.
2. Create a database named `learning_db`:

```sql
CREATE DATABASE learning_db;
```

3. Open `database.py` and update the SQLAlchemy connection URL with your PostgreSQL username and password:

```python
db_url = "postgresql+psycopg2://postgres:YOUR_PASSWORD@localhost:5432/learning_db"
```

The backend creates the `product` table automatically and inserts a few starter products only when the table is empty.

For a more secure setup, keep database credentials in environment variables rather than committing them in source code.

## Backend Setup

From the project root, activate the existing virtual environment:

```powershell
.\myenv\Scripts\Activate.ps1
```

If PowerShell blocks script execution, you can activate with Command Prompt instead:

```bat
myenv\Scripts\activate.bat
```

Install the required Python packages if they are not already installed:

```powershell
pip install fastapi uvicorn sqlalchemy psycopg2-binary
```

Start the API server:

```powershell
uvicorn main:app --reload
```

The backend runs at:

- API: http://127.0.0.1:8000
- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

## Frontend Setup

Open a second terminal and enter the client directory:

```powershell
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally:

- http://localhost:5173

The frontend is configured to call the API at `http://127.0.0.1:8000`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Return a backend welcome message |
| `GET` | `/products` | Get all products |
| `GET` | `/product/{id}` | Get a product by ID |
| `POST` | `/products` | Create a product |
| `PUT` | `/products/{id}` | Update a product |
| `DELETE` | `/products/{id}` | Delete a product |

### Product JSON Format

```json
{
  "id": 1,
  "name": "phone",
  "description": "budget phone",
  "price": 19999,
  "quantity": 50
}
```

## Available Frontend Commands

Run these commands from the `client` directory:

```powershell
npm run dev      # Start the development server
npm run build    # Create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build locally
```

## Common Issues

- **Connection refused:** Confirm both the FastAPI and Vite servers are running.
- **Database connection error:** Verify PostgreSQL is running and that `database.py` contains the correct database name, username, and password.
- **CORS error:** The backend allows the frontend origin `http://localhost:5173`.
- **Port already in use:** Stop the process using port `8000` or `5173`, or start the server with another port.
