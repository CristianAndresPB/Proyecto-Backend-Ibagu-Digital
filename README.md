    # Ibagué Digital - Proyecto completo (Demo)

    Contiene backend (Node.js + Express + MongoDB) y frontend simple (HTML/JS).

    ## Requisitos

- Node.js y npm
- MongoDB corriendo en localhost (o cambiar MONGO_URI en backend/.env)

## Ejecutar backend

```bash
cd backend
npm install
npm start
```

## Ejecutar frontend

Abrir `frontend/index.html` en el navegador (o servir con Live Server de VS Code).

## Endpoints principales

- POST /api/users/register
- POST /api/users/login
- GET /api/surveys
- POST /api/surveys (protegido: Authorization Bearer <token>)
- POST /api/responses (protegido)
- GET /api/results (protegido)
- GET /api/results/survey/:surveyId (protegido)

## Notas

El proyecto es una base para tu evidencia. Puedes extenderlo, mejorar validaciones y agregar pruebas unitarias.
