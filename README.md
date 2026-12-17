# Angular + Strapi CMS Website

This project contains an Angular 20 frontend and a Strapi 5 CMS backend. Published Strapi content powers the Home, Services, About Us, and Contact Us pages.

## Project structure

- `frontend/` - Angular single-page application
- `backend/` - Strapi CMS, content types, components, and API

## Requirements

- Node.js 22.19 or later (use a version supported by the installed Strapi release)
- npm 10 or later

## Run locally

Open two PowerShell terminals from the project root.

### Terminal 1: Strapi

```powershell
Set-Location .\backend
npm ci
Copy-Item .env.example .env
```

Edit `backend\.env` and replace every `replace-with-*` value with a unique, random secret before starting Strapi. Do not commit `.env`. For a local SQLite database, the configured database path is `.tmp/data.db`; it is created locally and ignored by Git.

```powershell
npm run develop
```

Open the Admin Panel at `http://localhost:1337/admin`. Create the first administrator through the setup screen; no administrator credentials are included in this repository.

### Terminal 2: Angular

```powershell
Set-Location .\frontend
npm ci
npm start
```

Open `http://localhost:4200`. The development API URL is configured in `frontend/src/environments/environment.ts`. Set the production API URL in `frontend/src/environments/environment.production.ts` before deploying.

## CMS content

Single types:

- Home Page (`home-page`)
- Service Page (`service-page`)
- About Page (`about-page`)
- Contact Page (`contact-page`)

Collection types:

- Service Item (`service-items`)
- Inquiry (`inquiries`)

Reusable components are in `backend/src/components/shared` (Highlight, Milestone, and Team Member).

Use the Strapi Admin Panel's **Content Manager** to edit single types, create and publish service items, update milestones/team members, manage contact details, and review inquiries. Use **Media Library** to upload CMS images. Content changes are shown when the Angular page fetches the latest published content.

The backend bootstrap configures public reads for published website content and public inquiry creation. Inquiry reads and management remain restricted to authenticated administrators. Review **Settings > Users & Permissions plugin > Roles > Public** after starting the application to confirm those permissions.

## API endpoints

- `GET /api/home-page?populate=*`
- `GET /api/service-page?populate=*`
- `GET /api/service-items?populate=*`
- `GET /api/about-page?populate=*`
- `GET /api/contact-page?populate=*`
- `POST /api/inquiries`

Example inquiry request:

```json
{
  "data": {
    "fullName": "Sample User",
    "email": "sample@example.com",
    "phone": "+1 555 0100",
    "subject": "Project inquiry",
    "message": "Please contact me to discuss a new project."
  }
}
```

The public API must not be granted inquiry list/read/update/delete permissions. Never put Strapi administrative credentials or private API tokens in Angular code.

## Build

```powershell
Set-Location .\frontend
npm run build

Set-Location ..\backend
npm run build
```

## Environment and deployment

`backend/.env.example` contains placeholders only; replace them with locally generated secrets. The frontend environment files contain public API base URLs, not credentials. The SQLite database, local environment files, uploaded runtime media, dependencies, and generated build output are excluded from Git.

For production, configure secure Strapi secrets, HTTPS API URLs, CORS allowlists, persistent database and media storage, and the production Angular environment. Do not use the development SQLite database as a production persistence strategy.
