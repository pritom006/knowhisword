# KnowHisWords.com

Understand the Bible, one verse at a time. Choose a book, chapter and verse, read it in the World English Bible, then open layered explanations according to membership.

## Repository layout

```
.postman/     Postman's own workspace link files (written by the Postman app when the repo is connected)
backend/      Django REST Framework API (structure only, not built yet)
deploy/       Docker, Nginx and server scripts for staging and production
frontend/     Next.js website (built, runs in demo mode)
postman/      API collections and environments for testing the backend
```

| Folder      | Status                                                                                                     | Start here                               |
| ----------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `frontend/` | Every screen in the brief works. Sign-in, payments and the admin import are simulated until the API exists | [frontend/README.md](frontend/README.md) |
| `backend/`  | Folders and empty placeholder files only                                                                   | [backend/README.md](backend/README.md)   |
| `deploy/`   | Empty folders                                                                                              | [deploy/README.md](deploy/README.md)     |
| `postman/`  | Empty folders                                                                                              | [postman/README.md](postman/README.md)   |

## Run the website

```bash
cd frontend
npm install
npm run dev   # http://localhost:3000
```
