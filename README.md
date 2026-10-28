# Stack Track

A small full-stack CRUD app for company records: a Django REST Framework API with a React (Vite) dashboard on top. I built it for a full-stack development practical exam.

The dashboard is a split view. The form for adding or editing a company stays pinned on one side while the table of records scrolls on the other, and the header shows a live clock, the record count and the last update time.

## Data model

One model, `Company`, with the validation rules the exam asked for:

| Field | Rule |
| --- | --- |
| `company_name` | required, at least 5 characters |
| `email_id` | required, valid email |
| `company_code` | optional, unique when given |
| `website` | optional, valid URL |
| `created_time` | set automatically |

The rules live on the Django model, so the API rejects bad input even if the frontend checks are skipped. The frontend repeats the checks so errors show before submitting.

## API

A DRF `ModelViewSet` registered on a router under `/api/`:

| Method | Path | Action |
| --- | --- | --- |
| GET | `/api/companies/` | list companies |
| POST | `/api/companies/` | create a company |
| GET | `/api/companies/{id}/` | get one company |
| PUT | `/api/companies/{id}/` | update a company |
| DELETE | `/api/companies/{id}/` | delete a company |

## Run it

You need Python 3.10+ and Node 18+.

**Backend** (from the repo root, where `manage.py` is):

```bash
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver
```

The API runs on http://127.0.0.1:8000/api/companies/.

**Frontend** (in a second terminal):

```bash
cd chanakya-frontend
npm install
npm run dev
```

Open http://localhost:5173. The frontend expects the API at `http://127.0.0.1:8000`.

## Project layout

```text
manage.py
chanakya_backend/     Django settings and URL routing
companies/            model, serializer and viewset
chanakya-frontend/
  src/App.jsx         dashboard, form and table
  src/App.css         styling (plain CSS, no UI library)
```

## Stack

Django 5, Django REST Framework, django-cors-headers, SQLite, React 19, Vite, Axios.
