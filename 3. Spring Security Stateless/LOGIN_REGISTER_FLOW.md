# Stateless Security: Registration and Login Flow

This document explains the registration and login flow for the Spring Security Stateless project. The architecture uses a React frontend, a Spring Security backend, and token-based authentication with both access and refresh tokens.

## Overview

- Frontend: React
- Backend: Spring Security
- Authentication style: stateless token-based auth
- Tokens used: access token and refresh token
- Transport: JSON over HTTP
- Client state: access token is used for API calls; refresh token is used to obtain a new access token when needed

## Registration Flow

1. The user opens the Register page in the React app.
2. The user enters full name, email, password, confirm password, and optional role information if the UI supports it.
3. The frontend validates the form before submitting.
4. The frontend sends a `POST` request to the backend registration endpoint, usually something like `/api/auth/register`.
5. The backend checks whether the email already exists.
6. The backend validates the password and confirms the role assignment rules.
7. The password is encoded before saving.
8. A new user record is created in the database.
9. The backend returns a success response.
10. The user is redirected to the login page.

### Registration Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant UI as React Register Page
    participant Client as AuthService
    participant API as Spring Security Backend
    participant Service as Auth Service Layer
    participant Repo as User Repository
    participant DB as Database

    User->>UI: Enter registration details
    UI->>UI: Validate required fields and password match
    UI->>Client: submitRegister(userData)
    Client->>API: POST /api/auth/register
    API->>Service: register(request)
    Service->>Repo: check email existence
    Repo->>DB: Query user by email
    DB-->>Repo: Existing user or empty result
    Repo-->>Service: Result
    Service->>Service: Encode password
    Service->>Repo: save(new user)
    Repo->>DB: Insert user record
    DB-->>Repo: Saved user
    Repo-->>Service: Saved user
    Service-->>API: Registration success
    API-->>Client: 201 Created
    Client-->>UI: Success response
```

## Login Flow

1. The user opens the Login page in the React app.
2. The user enters email and password.
3. The frontend sends a `POST` request to the login endpoint, usually `/api/auth/login`.
4. Spring Security authenticates the request using the email as the username field.
5. The backend loads the user by email.
6. The password is verified against the stored encoded password.
7. If authentication succeeds, the backend generates an access token and a refresh token.
8. The backend returns the access token to the client and stores or sets the refresh token according to the implementation strategy.
9. The React app keeps the access token for API requests.
10. The user is redirected to the protected area of the app.

### Login Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant UI as React Login Page
    participant Client as AuthService
    participant API as Spring Security Backend
    participant Auth as Authentication Manager
    participant UserService as User Details Service
    participant Repo as User Repository
    participant DB as Database
    participant Token as Token Service

    User->>UI: Enter email and password
    UI->>Client: submitLogin(credentials)
    Client->>API: POST /api/auth/login
    API->>Auth: authenticate(email, password)
    Auth->>UserService: load user by email
    UserService->>Repo: findByEmail(email)
    Repo->>DB: Query user by email
    DB-->>Repo: User record
    Repo-->>UserService: User entity
    UserService-->>Auth: UserDetails
    Auth->>Auth: Verify password hash
    Auth->>Token: generate access token
    Auth->>Token: generate refresh token
    Token-->>API: Tokens
    API-->>Client: Login response with tokens
    Client-->>UI: Store access token and continue
```

## Access Token Flow

1. The React app includes the access token in the `Authorization` header for protected requests.
2. The backend validates the access token on every request.
3. If the token is valid and not expired, the request is allowed.
4. If the token is expired, the backend rejects the request with an unauthorized response.

## Refresh Token Flow

1. When the access token expires, the React app calls the refresh endpoint.
2. The refresh token is sent to the backend, either through an HTTP-only cookie or a secure request body/header depending on the implementation.
3. The backend validates the refresh token.
4. If the refresh token is valid, the backend issues a new access token.
5. The React app stores the new access token and retries the original request.
6. If the refresh token is invalid or expired, the user is forced to log in again.

### Refresh Token Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant UI as React App
    participant Client as Axios / Auth Service
    participant API as Spring Security Backend
    participant Token as Token Service

    User->>UI: Perform protected action
    UI->>Client: Send request with access token
    Client->>API: Protected API call
    API-->>Client: 401 Unauthorized because access token expired
    Client->>API: POST /api/auth/refresh with refresh token
    API->>Token: Validate refresh token
    Token-->>API: Refresh token valid
    API-->>Client: New access token
    Client->>API: Retry protected API call with new access token
    API-->>Client: 200 OK
```

## Frontend Behavior

- `AxiosHelper.js` creates the axios instance used by the React app.
- `withCredentials: true` allows cookie-based token flows when the backend uses cookies for refresh tokens.
- The login and register pages should call the auth service functions for the corresponding endpoints.
- After login, the access token should be stored in a safe client-side location according to the app’s security strategy.
- Protected requests should always use the latest valid access token.

## Key Backend Rules

- Registration creates a new user after validation.
- Login is authenticated by Spring Security.
- Access tokens are short-lived and used for API access.
- Refresh tokens are longer-lived and used to obtain a new access token.
- The backend remains stateless because it does not rely on server session state for authentication.
- Authorization is derived from the token claims and user roles.

## Important Notes

- This flow is stateless because the server does not keep a login session for the user.
- The access token is the primary credential for API calls.
- The refresh token exists so the user can stay signed in without re-entering credentials every time the access token expires.
- If the refresh token is lost, revoked, or expired, the user must log in again.
