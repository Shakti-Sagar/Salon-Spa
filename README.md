# Somnath Salon & Spa

A responsive, cinematic website for Somnath Salon & Spa. The React frontend includes an animated intro, service listings and pricing, an image gallery, customer reviews, contact details, and an appointment form that prepares a booking message for WhatsApp.

## Project layout

- `Frontend/` — React 19 single-page app, styled with Tailwind CSS and animated with Framer Motion. Lenis provides smooth scrolling.
- `Backend/` — optional FastAPI service with MongoDB-backed status-check endpoints under `/api`.
- `memory/PRD.md` — product requirements, implemented features, and remaining business-owner setup.

The website currently works independently of the backend: appointments open WhatsApp directly, and the frontend does not call the FastAPI endpoints.

## Requirements

- Node.js and Yarn (the frontend specifies Yarn 1.22.22)
- Python 3.10+ and MongoDB only if you intend to run the optional backend

## Run the frontend

From the repository root:

```powershell
cd Frontend
yarn install
yarn start
```

Open [http://localhost:3000](http://localhost:3000).

Available frontend scripts (run from `Frontend/`):

| Command | Description |
| --- | --- |
| `yarn start` | Start the development server |
| `yarn test` | Run the Create React App test runner |
| `yarn build` | Create an optimized production build in `Frontend/build/` |

## Optional backend

The FastAPI service requires a MongoDB connection. Create `Backend/.env` with:

```dotenv
MONGO_URL=mongodb://localhost:27017
DB_NAME=somnath_salon
CORS_ORIGINS=http://localhost:3000
```

Use your actual MongoDB connection string and database name. For a deployed frontend, set `CORS_ORIGINS` to its exact origin(s) rather than `*`.

Install dependencies and run the API from the repository root:

```powershell
python -m venv Backend/.venv
Backend\.venv\Scripts\Activate.ps1
python -m pip install -r Backend/requirements.txt
python -m uvicorn server:app --app-dir Backend --reload --host 127.0.0.1 --port 8000
```

The API is available at `http://127.0.0.1:8000`; interactive documentation is at `http://127.0.0.1:8000/docs`. It provides `GET /api/`, `POST /api/status`, and `GET /api/status`. The frontend does not currently use these endpoints.

## Site configuration and content

Update the business details, opening hours, images, and SEO text in `Frontend/src/config/site-config.js`. Replace placeholder contact information before launch; the WhatsApp number must include the country code and digits only. Service names/prices, gallery images, and review content are maintained in:

- `Frontend/src/data/services.js`
- `Frontend/src/data/gallery.js`
- `Frontend/src/data/reviews.js`

The site includes a keyboard-operable gallery lightbox, review details, responsive navigation, and reduced-motion handling for the animated intro. Reviews, prices, statistics, and imagery should be verified or replaced with approved business information before publication.

## Production

Build the static frontend with `yarn build` from `Frontend/` and deploy the contents of `Frontend/build/` to a static hosting provider. The optional API must be hosted separately with MongoDB connectivity and appropriately configured CORS if it is later connected to the website.
