# Stateful Spring Security: Login and Registration Flow

This document describes the registration and login flow for the Spring Security Stateful project. Unlike the manual security app, this project uses Spring Security form login, a server-side session, Thymeleaf views, and a custom `UserDetailsService`.

## Overview

- Public pages: `/`, `/login`, `/register`
- Protected page after success: `/dashboard`
- Authentication type: session-based form login
- User lookup: email-based through `CustomUserDetailService`
- Password hashing: `BCryptPasswordEncoder`
- Logout: session invalidation with cookie deletion

## Registration Flow

1. The user opens the Register page at `/register`.
2. The browser renders `register.html`.
3. The user enters name, email, password, and confirm password.
4. The form submits a `POST` request to `/register`.
5. `UserController.register(...)` validates that the password is present.
6. `UserController.register(...)` checks that password and confirm password match.
7. `UserService.register(...)` checks whether the email already exists.
8. The password is encoded with `BCryptPasswordEncoder`.
9. A new `User` entity is created with the `USER` role.
10. The user is saved in the database.
11. The browser is redirected to `/login` with a success message.

### Registration Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant View as register.html
    participant Controller as UserController
    participant Service as UserService
    participant Repo as UserRepo
    participant DB as Database

    User->>View: Enter name, email, password, confirm password
    View->>Controller: POST /register
    Controller->>Controller: Validate password and confirm password
    Controller->>Service: register(request)
    Service->>Repo: existsByEmail(email)
    Repo->>DB: Query by email
    DB-->>Repo: Existing user or empty result
    Repo-->>Service: Exists / not exists
    Service->>Service: Encode password with BCrypt
    Service->>Repo: save(user)
    Repo->>DB: Insert new user
    DB-->>Repo: Saved user
    Repo-->>Service: Saved user
    Service-->>Controller: Registration complete
    Controller-->>View: Redirect to /login
```

## Login Flow

1. The user opens the Login page at `/login`.
2. The browser renders `login.html`.
3. The user enters email and password.
4. The form submits a `POST` request to `/login`.
5. Spring Security intercepts the request and runs form authentication.
6. `CustomUserDetailService.loadUserByUsername(...)` loads the user by email.
7. `CustomUserDetails` provides the stored password and authorities.
8. Spring Security compares the submitted password with the stored BCrypt hash.
9. If authentication succeeds, Spring creates an HTTP session.
10. The user is redirected to `/dashboard`.
11. If authentication fails, the user is redirected back to `/login?error`.

### Login Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant View as login.html
    participant Security as Spring Security
    participant UserDetailsService as CustomUserDetailService
    participant UserDetails as CustomUserDetails
    participant Repo as UserRepo
    participant DB as Database
    participant Dashboard as dashboard.html

    User->>View: Enter email and password
    View->>Security: POST /login
    Security->>UserDetailsService: loadUserByUsername(email)
    UserDetailsService->>Repo: findByEmail(email)
    Repo->>DB: Query user by email
    DB-->>Repo: User record
    Repo-->>UserDetailsService: User entity
    UserDetailsService->>UserDetails: Wrap user as UserDetails
    Security->>Security: Compare password with BCrypt hash
    Security->>Security: Create authenticated session
    Security-->>Dashboard: Redirect to /dashboard
```

## Logout Flow

1. The authenticated user opens `/dashboard`.
2. The page shows a logout button.
3. The form submits a `POST` request to `/logout`.
4. Spring Security invalidates the HTTP session.
5. Spring Security deletes the `JSESSIONID` cookie.
6. The user is redirected to `/login?logout`.

### Logout Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant Dashboard as dashboard.html
    participant Security as Spring Security
    participant Session as HTTP Session

    User->>Dashboard: Click Logout
    Dashboard->>Security: POST /logout
    Security->>Session: Invalidate session
    Security->>Security: Delete JSESSIONID cookie
    Security-->>Dashboard: Redirect to /login?logout
```

## Security Rules in This Project

- `/`, `/login`, `/register`, and static assets are public.
- `/dashboard` requires an authenticated session.
- `/admin/**` requires the `ADMIN` role.
- `/user/**` requires the `USER` role.
- Login uses the `email` field as the username parameter.
- Passwords are never stored in plain text.
- Session concurrency is limited to one session per user.
- Remember-me support is enabled through Spring Security defaults.

## Key Classes

- `SecurityConfig` defines the security rules, login page, logout behavior, and session policy.
- `UserController` handles page routing and registration form submission.
- `UserService` creates and stores new users.
- `CustomUserDetailService` loads users from the database by email.
- `CustomUserDetails` adapts the entity to Spring Security’s `UserDetails` contract.

## Important Notes

- This flow is stateful because authentication is preserved on the server through the HTTP session.
- The login page is custom, but Spring Security still processes the authentication request.
- The registration flow is application-managed, while the login flow is Spring Security-managed.
- The dashboard is the post-login landing page after successful authentication.
