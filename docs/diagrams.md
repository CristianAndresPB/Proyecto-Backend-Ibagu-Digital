    # Diagramas (sencillos)

    ## Diagrama de paquetes

- backend/
  - controllers/
  - models/
  - routes/
  - middleware/
  - config/

## Diagrama de clases (resumen)

- User: id, name, email, password
- Survey: id, question, options[]
- Response: id, surveyId, answer, userId

## Mapa de navegación (frontend)

- Página principal (index.html)
  - Registro / Login
  - Crear encuesta (protegido)
  - Listar encuestas
  - Responder encuesta
  - Ver resultados
