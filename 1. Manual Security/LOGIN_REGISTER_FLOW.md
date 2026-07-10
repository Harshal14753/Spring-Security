# Manual Security: Login and Registration Flow

This document describes the authentication flow for the Manual Security project and shows how the React frontend communicates with the Spring Boot backend.

## Login Flow

1. The user opens the Login page in the React app.
2. The user enters an email and password.
3. The frontend sends a `POST` request to `/api/auth/login`.
4. `AuthController` forwards the request to `AuthService.login(...)`.
5. `AuthService` loads the user by email from the database.
6. The password is verified with `BCryptPasswordEncoder.matches(...)`.
7. If the credentials are valid, the user record is returned to the client.

### Login Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant UI as React Login Page
    participant Client as AuthService.js
    participant API as AuthController
    participant Service as AuthService
    participant Repo as AuthRepo
    participant DB as Database

    User->>UI: Enter email and password
    UI->>Client: submitLogin(userData)
    Client->>API: POST /api/auth/login
    API->>Service: login(email, password)
    Service->>Repo: findByEmail(email)
    Repo->>DB: Query user by email
    DB-->>Repo: User record
    Repo-->>Service: User record
    Service->>Service: BCrypt password match check
    Service-->>API: User object
    API-->>Client: 200 OK
    Client-->>UI: Login response
```

## Registration Flow

1. The user opens the Register page in the React app.
2. The user enters name, email, password, and confirm password.
3. The frontend checks that password and confirm password match.
4. The frontend sends a `POST` request to `/api/auth/register`.
5. `AuthController` checks the confirm password again.
6. `AuthService.register(...)` verifies that the email is not already registered.
7. The password is hashed with `BCryptPasswordEncoder`.
8. A new user is saved with the `USER` role.
9. The API returns a success message with `201 Created`.

### Registration Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant UI as React Register Page
    participant Client as AuthService.js
    participant API as AuthController
    participant Service as AuthService
    participant Repo as AuthRepo
    participant DB as Database

    User->>UI: Enter registration details
    UI->>UI: Validate password and confirm password
    UI->>Client: submitRegister(userData)
    Client->>API: POST /api/auth/register
    API->>API: Verify confirmPassword matches password
    API->>Service: register(name, email, password)
    Service->>Repo: existsByEmail(email)
    Repo->>DB: Check existing user
    DB-->>Repo: Exists / not exists
    Repo-->>Service: Result
    Service->>Service: Hash password and set USER role
    Service->>Repo: save(user)
    Repo->>DB: Insert new user
    DB-->>Repo: Saved user
    Repo-->>Service: Saved user
    Service-->>API: Success message
    API-->>Client: 201 Created
    Client-->>UI: Registration response
```

## Key Backend Rules

- Login uses email and password only.
- Registration requires name, email, password, and confirm password.
- Duplicate emails are blocked on the server.
- Passwords are stored after BCrypt hashing.
- New accounts are assigned the `USER` role.