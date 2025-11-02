# Guardian Quebrada

Aplicación web profesional para el monitoreo predictivo de desbordes de quebradas e inundaciones. El proyecto incluye un frontend en React + Vite con TailwindCSS y una API de ejemplo construida con FastAPI que simula el pronóstico de riesgo.

## Características

- **Dashboard de predicción** con botón de consulta a la API, visualización del nivel de riesgo, probabilidad y recomendaciones dinámicas.
- **Diseño natural** con paleta inspirada en tonos verdes, azules y terrosos, íconos alusivos al agua y modo oscuro opcional.
- **Subpáginas informativas** sobre educación y prevención, tecnología y monitoreo, y comunicación de emergencia.
- **Sección institucional** con datos de contacto y articulación comunitaria.
- **Backend FastAPI** que genera respuestas de riesgo aleatorias para fines demostrativos.

## Requisitos previos

- Node.js 18 o superior
- Python 3.11 o superior (para ejecutar la API de ejemplo)

## Instalación

```powershell
# Instalar dependencias del frontend
npm install

# Instalar dependencias del backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r api/requirements.txt
```

## Ejecución en desarrollo

En dos terminales separadas:

```powershell
# 1. Backend FastAPI
uvicorn api.main:app --reload --port 8000

# 2. Frontend (Vite)

```

El frontend utiliza un proxy para consumir `http://localhost:8000/api/prediction`, por lo que no es necesario configurar CORS adicional.

## Scripts disponibles

- `npm run dev` – inicia el servidor de desarrollo de Vite.
- `npm run build` – compila el proyecto para producción.
- `npm run preview` – sirve la build generada.
- `npm run lint` – ejecuta ESLint con reglas para React + TypeScript.
- `npm run format` – formatea el código con Prettier.

## Estructura del proyecto

```
├── api/                 # FastAPI con endpoint de predicción
├── public/              # Recursos estáticos
├── src/
│   ├── components/      # Componentes de UI reutilizables
│   ├── pages/           # Páginas del dashboard y subpáginas
│   ├── services/        # Clientes HTTP y helpers
│   └── utils/           # Utilidades de dominio
├── tailwind.config.ts   # Configuración de TailwindCSS
└── vite.config.ts       # Configuración de Vite con proxy a la API
```

## Próximos pasos sugeridos

1. Sustituir la API simulada por un modelo de predicción real o datos históricos.
2. Añadir autenticación para equipos técnicos y comunidad.
3. Desplegar el frontend en un servicio estático (por ejemplo, Vercel) y el backend en un servicio gestionado (por ejemplo, Railway).

## Licencia

Proyecto desarrollado para fines demostrativos en el marco de Sabana Hackatón 2025.
