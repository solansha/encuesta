# Encuesta de la clase · Laboratorios 1 y 2

Interfaz de la Encuesta hecha con componentes de React. Al elegir una opción o escribir, la respuesta se guarda y el encabezado muestra cuántas preguntas llevas.

## Cómo ejecutar

    npm install
    npm run dev
    npm run lint
    npm run build

Luego abre http://localhost:5173

## Estructura

- `src/components`: un componente por archivo (Header, Footer, Panel, RegisterForm, QuestionCard, ChoiceOption, TextAnswer, AdminQuestionForm).
- `src/data/questions.js`: las 3 preguntas de prueba, que llegan a los componentes por props.
- `src/App.jsx`: dueño del state `answers`.

## Cómo funciona el state

- `answers` vive en `App` como un objeto `{ idDePregunta: valor }`.
- Baja a `ChoiceOption` y `TextAnswer` como `checked` y `value`.
- Sube con `onAnswer(questionId, value)`, y `App` lo reemplaza con spread, sin mutarlo.
- El progreso del encabezado se calcula de `answers` en cada render, no tiene otro `useState`.
- `Panel` recibe solo `title` y `children` y genera su id con `useId`.

## Declaración de uso de IA

Usé Claude para obtner plantillas bases de los codigos y guiarme 