# Prueba Tecnica — Backend / Frontend / Base de Datos

Bienvenido/a. Este repositorio contiene una prueba tecnica disenada para evaluar
las habilidades que usaras en tu dia a dia: Node.js serverless, Vue 2 + Quasar,
MySQL/MariaDB y observabilidad con logs estructurados.

El dominio del ejercicio (un sistema simple de **tickets de soporte**) es
deliberadamente generico — no es el negocio real del equipo. Lo que se evalua
es como aplicas los mismos patrones y buenas practicas que usamos en produccion:
Repository / Service / Handler, integraciones REST con sistemas externos,
formularios reactivos, stored procedures y logging estructurado.

## Estructura del repositorio

```
prueba-tecnica/
├── backend/    Skeleton de Lambda Node.js (Repository/Service/Handler)
├── frontend/   Skeleton Vue 2 + Quasar 1.x
├── database/   schema.sql, seed.sql y stored procedures
├── docker-compose.yml
└── docs/
    ├── enunciado.md          Ejercicios a resolver (leer primero)
    └── rubrica-evaluacion.md Como sera evaluada tu entrega
```

## Como empezar

1. Lee **[docs/enunciado.md](docs/enunciado.md)** completo antes de escribir código.
2. Levanta el entorno local:
   ```sh
   docker compose up -d
   ```
   Esto crea una instancia de MySQL con el schema y los datos semilla ya cargados
   (ver `database/schema.sql` y `database/seed.sql`).
3. Backend: `cd backend && cp .env.example .env && npm install && npm start`
   (ver [`backend/README.md`](backend/README.md) para mas detalle).
4. Frontend: `cd frontend && cp .env.example .env && npm install && npm run dev`
   (ver [`frontend/README.md`](frontend/README.md) para mas detalle).
5. Resuelve los ejercicios marcados con `// TODO` en el codigo.
6. Cuando termines, sigue las instrucciones de entrega en `docs/enunciado.md`.

## Tiempo estimado

3–4 horas para los ejercicios obligatorios. Los bonus son opcionales y no
se esperan dentro de ese tiempo — resuelvelos solo si te sobra margen.

## Preguntas

Si algo en el enunciado es ambiguo, documenta la suposicion que tomaste en el
PR/entrega en lugar de bloquearte. Evaluamos tambien tu criterio para resolver
ambiguedad, tal como pasaria en un proyecto real.
