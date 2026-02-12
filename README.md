# Train Schedule API (Backend)

The backend part of the **Train Schedule** application, implemented on **NestJS**.
The API is responsible for user authorization and CRUD operations for trains.

---

## Tech Stack

* NestJS
* TypeScript
* JWT authentication
* class-validator
* REST API

---

## Installation

```bash
npm install
```

---

## Run project

### development

```bash
npm run start:dev
```

### production

```bash
npm run build
npm run start:prod
```

---

## Environment variables

Create an `.env` file in the root of your backend project:

```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=
DB_NAME=train-schedule

JWT_SECRET=supersecretkey
JWT_EXPIRES=1d
```

---

## Authentication

Authorization is implemented through:

* JWT strategy
* AuthGuard
* Bearer token

Example:

```
Authorization: Bearer <token>
```

---

## Project structure

```
src/
 ├ auth/
 ├ users/
 ├ trains/
 ├ app.module.ts
 └ main.ts
```

---


## Author

Burlaka Maksym
