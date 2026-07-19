# MERN-Frontend
Frontend for MERN Stack Starter App (Mongo, Express, React, Node)

## Want to run the whole project (Backend + Frontend + MongoDB)?
Navigate to an upper folder or follow [this link](../README).

## How to run the Frontend application
1. Clone the repository, navigate to it in the terminal and run:
```
npm install
```
This will install all required packages defined in `package.json` file.

2. In the app root folder, create an `.env` file with `VITE_API_HOSTNAME` variable. You can use `.env.template` file as a reference.

3. Run `npm start`

> Note: The frontend is built with Vite. Environment variables must be prefixed with `VITE_`.

## How to run tests
`npm test` runs Vitest with React Testing Library.
