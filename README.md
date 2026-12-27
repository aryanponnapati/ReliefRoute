# ReliefRoute
### AI-Powered Civic Grievance Management Platform

ReliefRoute is a full-stack civic grievance management platform designed to help authorities efficiently identify, manage and prioritise infrastructure problems reported by citizens.

It uses AI to categorise complaints, assign them to relevant departments and identify duplicate reports based on geographical proximity. Multiple complaints concerning the same underlying problem can be consolidated into a single issue, helping administrators understand its impact on the community.

## Problem Statement

Inefficient civic grievance management makes it difficult for municipal authorities to identify recurring infrastructure problems, manage duplicate complaints and prioritise issues based on their impact on citizens.

## Key Features

- **AI-Based Complaint Categorisation:** Automatically analyses complaints and identifies their appropriate category.
- **Automated Department Assignment:** Assigns complaints to relevant municipal departments using AI-based classification.
- **Location-Based Duplicate Detection:** Uses the Haversine formula to identify similar complaints within a 100-metre radius.
- **Complaint Consolidation:** Groups multiple complaints concerning the same underlying problem into a single issue.
- **Administrative Dashboard:** Provides an overview of complaints, issues and department workloads.
- **Issue Management:** Allows administrators to manage issue priorities, statuses and department assignments.
- **Citizen Management:** Supports administrative management of citizen records.

## AI Integration

ReliefRoute uses a zero-shot classification model from Hugging Face Transformers:

`MoritzLaurer/deberta-v3-xsmall-zeroshot-v1.1-all-33`

The model is used to classify complaint descriptions and assist with department assignment without requiring a separately trained model for each category.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL, SQLAlchemy |
| AI/ML | Hugging Face Transformers |
| Maps | Leaflet, OpenStreetMap |
| API Communication | Axios |
| Development Tools | VS Code, Postman, pgAdmin |

## Project Architecture

```text
              RELIEFROUTE
                   |
          +--------+--------+
          |                 |
       Frontend           Backend
          |                 |
       React.js           FastAPI
          |                 |
       Axios          AI Classification
          |                 |
          +--------+--------+
                   |
              SQLAlchemy
                   |
              PostgreSQL
```

## Project Structure

```text
Relief_Route/
|
|-- backend/
|   |-- app/
|   |   |-- main.py
|   |   |-- models.py
|   |   |-- schemas.py
|   |   |-- database.py
|   |   |-- services.py
|   |-- test_ai.py
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- App.jsx
|   |   |-- api.js
|   |   |-- App.css
|   |   |-- index.css
|
|-- .gitignore
```

## Running the Project Locally

### Prerequisites

- Python
- Node.js and npm
- PostgreSQL

### 1. Clone the Repository

```bash
git clone https://github.com/aryanponnapati/ReliefRoute.git
cd ReliefRoute
```

### 2. Backend Setup

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```cmd
venv\Scripts\activate
```

Install the backend dependencies:

```bash
pip install fastapi uvicorn sqlalchemy==1.4.54 psycopg2-binary python-dotenv transformers torch
```

Configure your PostgreSQL connection using a `.env` file inside the `backend` directory:

```env
DATABASE_URL=your_postgresql_connection_string
```

Start the backend from the `backend` directory:

```bash
cd backend
uvicorn app.main:app --reload
```

Backend API: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Future Improvements

- Citizen authentication and role-based access control.
- Deployment and cloud database integration.
- Enhanced geospatial complaint matching.
- Real-time complaint status notifications.
- Advanced analytics for identifying recurring civic infrastructure problems.

## Developer

**Aryan Ponnapati**

Computer Science and Engineering Student

[GitHub Repository](https://github.com/aryanponnapati/ReliefRoute)