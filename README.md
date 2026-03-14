# Gestão de Empreendimentos (Empreendimentos Management)

## Solution Description

This project is a web application designed for the management of `empreendimentos` (enterprises/projects). It provides a full CRUD (Create, Read, Update, Delete) interface that allows authorized users to register new enterprises, view the existing list, edit details, and remove them from the system. The application features a mocked backend using `json-server` for data persistence and authentication.

The system implements Role-Based Access Control (RBAC):

- **Admin Users** have full privileges to manage the entire lifecycle of an enterprise.
- **Reader Users** have restricted access, allowing them only to view the list of enterprises without modifications.

## System Access (Mocked Users)

To access the application, you can use the following pre-configured users from `db.json`:

1. **Administrator** (Can view, create, edit, and delete empreendimentos)
   - **E-mail:** `admin@empreendimentos.com`
   - **Password:** `admin123`

2. **Reader** (Can only view the list of empreendimentos)
   - **E-mail:** `reader@empreendimentos.com`
   - **Password:** `reader123`

## Technologies Used

The project was built using a modern React stack:

- **[Next.js](https://nextjs.org/)**: Framework for building the React application, utilizing the App Router architecture.
- **[ReactJS](https://react.dev/)**: JavaScript library for building user interfaces.
- **[Redux Toolkit](https://redux-toolkit.js.org/)**: For global state management, handling authentication state and the enterprise data flow.
- **[Material UI 6 (MUI)](https://mui.com/)**: As the component library for building a responsive, consistent, and accessible user interface.
- **[Zod](https://zod.dev/) & React Hook Form**: For form validation and state management in the creation and editing workflows.
- **[Jest](https://jestjs.io/) & React Testing Library**: For integration and component testing.
- **json-server**: For mocking the REST API and database.

## General Project Structure

```text
gestao-de-empreendimentos/
├── db/                       # Mocked database file (db.json) for json-server
├── src/
│   ├── app/                  # Next.js App Router pages and layouts
│   │   ├── (app)/            # Authenticated application routes (empreendimentos, admin)
│   │   └── (auth)/           # Authentication routes (login)
│   ├── components/           # Shared, reusable React UI components
│   ├── services/             # API communication layer (fetch calls to the mock server)
│   ├── store/                # Redux store configuration and slices (auth, empreendimentos)
│   ├── types/                # TypeScript interface definitions (Empreendimento, User)
│   └── utils/                # Helper functions and utilities
└── tests/                    # Configuration and setup for Jest testing
```

## Getting Started

Please, make sure you are into the root directory of the project (`gestao-de-empreendimentos`).

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Then, in a separate terminal, start the mock API server:

```bash
npm run server
```

This will start [json-server](https://github.com/typicode/json-server) on [http://localhost:3001](http://localhost:3001), which is used to mock a backend REST API by serving and persisting data from the `db/db.json` file.

> **Note:** Both the frontend (`npm run dev`) and the mock API (`npm run server`) need to be running simultaneously for the application to work correctly.

> **Note:** This project was develop with AI assistance. See the AI assistance roles bellow or into the `.agents/rules` folder:

- We are doing a pair programming;
- You should never write the code alone;
- You should make suggestion based on documentations of techonologies that we are using into the project;
- If you have a suggestion, I need to know "the why" of it;

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Running Tests

```bash
npm test              # run all tests
npm run test:watch    # run in watch mode (re-runs on file changes)
npm run test:coverage # run with coverage report
npx jest <filename>   # run a specific test file
```

## Project pitch

There is a pitch of the project avaliable at youtube:

https://youtu.be/GJAc31zJb40
