# Gastos App — Gestión de Gastos Mensuales

Aplicación web **full-stack** para la gestión de gastos mensuales.  
Permite crear categorías, registrar gastos, listar/ordenar/paginar resultados y administrar la información de forma simple y moderna.

## Stack Tecnológico

- **Frontend:** React, TypeScript, Tailwind CSS, Vite
- **Backend:** Python, FastAPI
- **Base de datos:** SQLite

---

## Requisitos Previos

Asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (recomendado versión LTS)
- [Python](https://www.python.org/) (3.10+ recomendado)
- [Git](https://git-scm.com/)

---

## Instrucciones para Clonar

```bash
git clone https://github.com/David-prog-wed/Gesti-n-de-Gastos-Mensuales.git
cd gastos-app
```

---

## Configuración y Ejecución del Backend

Desde la raíz del proyecto (`gastos-app`):

### 1) Crear entorno virtual

```bash
cd backend
python -m venv .venv
```

### 2) Activar entorno virtual

**Windows (PowerShell):**

```bash
.venv\Scripts\Activate.ps1
```

**Windows (CMD):**

```bash
.venv\Scripts\activate.bat
```

**Linux / macOS:**

```bash
source .venv/bin/activate
```

### 3) Instalar dependencias

```bash
pip install -r requirements.txt
```

### 4) Levantar servidor FastAPI

```bash
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend disponible en:

- API: `http://127.0.0.1:8000`
- Docs Swagger: `http://127.0.0.1:8000/docs`

---

## Configuración y Ejecución del Frontend

En otra terminal, desde la raíz del proyecto (`gastos-app`):

### 1) Instalar dependencias

```bash
cd frontend
npm install
```

### 2) Levantar servidor de desarrollo

```bash
npm run dev
```

Frontend disponible en:

- `http://localhost:5173`

> El frontend está configurado para consumir el backend en `http://localhost:8000`.

---

## Estructura del Proyecto

```text
gastos-app/
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── crud.py
│   │   └── database.py
│   ├── requirements.txt
│   └── expenses.db
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── services/
    │   ├── types/
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── package.json
    ├── tsconfig.json
    └── vite.config.ts
```

---

## Notas

- Asegúrate de tener el backend corriendo antes de probar flujos completos del frontend.
- Si cambia el puerto del backend, actualizar la configuración de `baseURL` en los servicios del frontend.
