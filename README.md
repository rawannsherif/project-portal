# Project Portal

A React and TypeScript project-management portal with authentication, protected dashboard routes, project filtering, mock API requests, and role-based access.

## Features

- Sign-in with a demo username and a session persisted in `localStorage`
- Protected dashboard routes that redirect signed-out users to the login page
- Project overview with active, on-hold, and completed counts
- Project list with URL-backed status and search filters
- Project details with status, owner, and date information
- Loading and error states with retry support
- Admin-only settings for the compact project-list preference
- Lazy-loaded settings route

## Demo accounts

| Username | Role |
| --- | --- |
| `sara` | Admin |
| `youssef` | Member |

Sign-in resolves locally from the demo accounts; mock project requests can simulate transient network failures. The admin account can access Settings, while the member account receives an access-denied message.

## Routes

| Path | Description |
| --- | --- |
| `/` | Home page |
| `/login` | Sign-in page |
| `/dashboard` | Protected project overview |
| `/dashboard/projects` | Filterable project list |
| `/dashboard/projects/:projectId` | Project details |
| `/dashboard/settings` | Admin-only compact-list settings |

Unknown routes render a Not found page.

## Development

```bash
npm install
npm run dev
```

The Vite development server will print the local URL. Use `npm run build` to create a production build.

## Testing and quality

```bash
npm test
npm run lint
npm run build
```

Tests use Vitest and Testing Library.

## Technology

- React 19
- TypeScript
- Vite
- React Router
- Vitest
- Testing Library
