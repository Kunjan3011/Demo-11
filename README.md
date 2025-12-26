# Freelancer ERP System

A lightweight ERP system designed for freelancers and clients, where projects are managed through completion-time selection and goal-based recommendations.

## Features

- **Client Portal**: Post projects, choose deadlines, and receive smart suggestions for pricing and resource allocation
- **Freelancer Portal**: Accept contracts, track milestones, and view progress transparently
- **Project Management**: Complete project lifecycle management from draft to completion
- **Contract Tracking**: Manage contracts with milestone tracking
- **Smart Recommendations**: AI-powered suggestions for pricing and resources

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion (animations)
- React Router
- React Query
- Zustand (state management)
- Lucide React (icons)

### Backend
- FastAPI
- SQLAlchemy
- SQLite (development)
- JWT Authentication
- Pydantic (validation)

## Project Structure

```
.
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   ├── UI/
│   │   │   └── Modals/
│   │   ├── pages/
│   │   │   ├── Dashboard/
│   │   │   ├── Projects/
│   │   │   ├── Contracts/
│   │   │   ├── Auth/
│   │   │   └── Profile/
│   │   ├── store/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── main.py
│   └── requirements.txt
└── README.md
```

## Getting Started

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend will run on `http://localhost:8000`

### Database Setup

The database will be automatically created on first run. To initialize tables:

```python
from app.core.database import engine, Base
from app.models import User, Project, Contract, Milestone
Base.metadata.create_all(bind=engine)
```

## Design Features

- **Modern Glass Morphism**: Beautiful glass-effect cards with backdrop blur
- **Gradient Accents**: Eye-catching gradient text and buttons
- **Smooth Animations**: Framer Motion powered transitions
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Mode Ready**: Color scheme supports future dark mode
- **Accessible**: Semantic HTML and proper ARIA labels

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user

### Projects
- `GET /api/v1/projects` - Get all projects
- `GET /api/v1/projects/{id}` - Get project by ID
- `POST /api/v1/projects` - Create new project

### Contracts
- `GET /api/v1/contracts` - Get all contracts
- `GET /api/v1/contracts/{id}` - Get contract by ID
- `POST /api/v1/contracts` - Create new contract

## License

MIT



