# ModelNest

ModelNest is a self-hosted web application for working with language models through a unified, browser-based interface. 

Repository: [github.com/2004shashwat17/ModelNest](https://github.com/2004shashwat17/ModelNest)

Translations: [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Português (Brasil)](README.br.md) · [Bosanski](README.bs.md) · [Dansk](README.da.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Ελληνικά](README.gr.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Norsk](README.no.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md) · [繁體中文](README.zht.md)

## Overview

ModelNest brings model connections, conversations, knowledge retrieval, and administration together in one web application. Run it with the included Ollama service or connect compatible model APIs. Application data is stored in a persistent data directory or container volume.

## Key Features

The following capabilities are implemented in this repository:

- Chat with models connected through Ollama and OpenAI-compatible APIs.
- Configure model connections and manage conversations.
- Create knowledge collections and retrieve relevant content for conversations.
- Upload and process documents for knowledge retrieval.
- Extend workflows with prompts, tools, functions, and integrations.
- Manage users, authentication, and application settings.

Available integrations and behavior depend on the configured services and application settings.

## Architecture

- **Frontend:** SvelteKit application, built with Vite and served as static frontend assets by the backend.
- **Backend:** Python application built on FastAPI, with API routers under `backend/open_webui/routers/`.
- **Persistence:** SQLAlchemy models and Alembic migrations; uploaded files and other runtime data are stored under the backend data directory.
- **Model services:** Provider integrations, including Ollama and OpenAI-compatible APIs, are implemented in the backend.
- **Supporting components:** Rust encryption code is located in `crypto/encryption/`; scripts and build utilities are in `scripts/`.

## Technology Stack

- Python 3.11 or 3.12, FastAPI, Uvicorn, SQLAlchemy, and Alembic.
- Svelte 5, SvelteKit, TypeScript, Vite, and Tailwind CSS.
- Node.js 18.13 through 22.x and npm for frontend development and builds.
- Docker and Docker Compose for containerized setup.
- Rust for the encryption component.

## Installation and Setup

### Docker Compose

Install Docker Engine with the Compose plugin, then run from the repository root:

```bash
docker compose up -d --build
```

The Compose configuration builds the application from this checkout and starts the included Ollama service. Open [http://localhost:3000](http://localhost:3000).

To stop the services:

```bash
docker compose down
```

### Local development prerequisites

- Python 3.11 or 3.12.
- Node.js 18.13 through 22.x and npm.
- `uv` for Python dependency management.
- Rust toolchain for work on the encryption component.

## Environment Configuration

Docker Compose maps the application to host port `3000` by default. Set `OPEN_WEBUI_PORT` in the shell or Compose `.env` file to select a different host port:

```dotenv
OPEN_WEBUI_PORT=3000
```

The Compose service connects to its bundled Ollama container at `http://ollama:11434`. To use another model provider, configure the corresponding provider settings and credentials in the application. For deployments, pass a persistent `WEBUI_SECRET_KEY` through the container environment and keep credentials out of version control. The supplied Compose file leaves this value empty so the application can generate its secret.

The backend reads additional configuration from environment variables. Refer to [`backend/open_webui/config.py`](backend/open_webui/config.py) for the available settings and defaults.

## Running Locally

Install the JavaScript and Python dependencies from the repository root:

```bash
npm ci
uv sync --locked
```

Start the backend in one terminal:

```bash
source .venv/bin/activate
cd backend
./dev.sh
```

Start the frontend development server in another terminal from the repository root:

```bash
npm run dev
```

The frontend is served by Vite (normally at [http://localhost:5173](http://localhost:5173)); the backend listens on port `8080` by default. The development script configures frontend-to-backend CORS for these local origins.

## Development Guide

- `npm run check` runs Svelte and TypeScript checks.
- `npm run test:frontend` runs frontend tests.
- `npm run lint` runs the configured frontend, type, and backend lint tasks.
- `npm run build` builds the frontend and runs the required asset preparation steps.
- `npm run format:backend` formats Python code.

See the scripts in [`package.json`](package.json), Python project configuration in [`pyproject.toml`](pyproject.toml), and the backend development launcher at [`backend/dev.sh`](backend/dev.sh) for details.

## Project Structure

```text
backend/
  open_webui/       FastAPI application, APIs, models, migrations, and runtime assets
crypto/
  encryption/       Rust encryption component
docs/               Project documentation
scripts/            Build, encryption, and localization utilities
src/                SvelteKit frontend
static/             Frontend static assets
test/               Tests and test fixtures
```


