# 🔐 Spring Security Learning Repository

A practical collection of **Spring Boot security projects** demonstrating the evolution of application security from manually implemented authentication to **stateful session-based security** and finally **stateless JWT-based authentication**.

This repository is designed as a hands-on learning project for understanding how authentication, authorization, password management, sessions, cookies, security configuration, and JWT-based security work in Spring Boot.

---

## 📚 Projects Included

The repository contains three independent Spring Boot security implementations:

```text
Spring-Security/
│
├── 1. Manual Security/
│   ├── frontend/
│   └── manualsecurity/
│
├── 2. Spring Security Stateful/
│   └── springsecuritystateful/
│
└── 3. Spring Security Stateless/
    ├── frontend/
    └── springsecurityjwt/
```

The three projects represent different approaches to securing a Spring Boot application.

---

# 1️⃣ Manual Security

The first project demonstrates how authentication and password handling can be implemented manually before introducing the full Spring Security authentication pipeline.

### 📁 Structure

The backend follows a layered architecture:

```text
manualsecurity/
└── src/main/java/com/manualsecurity/
    ├── config/
    ├── controller/
    ├── dto/
    ├── entiry/
    ├── repo/
    ├── service/
    └── ManualsecurityApplication.java
```

The project also contains a separate React frontend and a `LOGIN_REGISTER_FLOW.md` document describing the login/registration flow.

### 🔑 Concepts Demonstrated

* Manual authentication flow
* User registration
* Login and authentication
* Password hashing
* Password encoding
* DTO-based request/response handling
* Repository pattern
* Service layer
* Controller layer
* PostgreSQL database integration
* CORS configuration
* React frontend integration

The project explicitly includes password configuration and CORS configuration classes.

### 🛠️ Technologies

* Java 17
* Spring Boot
* Spring Web MVC
* Spring Data JPA
* PostgreSQL
* Spring Security Crypto
* Lombok
* Maven
* React
* Vite

The project's Maven configuration specifies Java 17 and includes Spring Data JPA, Spring Web MVC, PostgreSQL, Lombok, and Spring Security Crypto.

---

# 2️⃣ Spring Security Stateful

The second project introduces **Spring Security's stateful authentication model**.

Instead of manually handling authentication, the application uses Spring Security components to authenticate users and maintain authentication state using the server-side security context and session mechanism.

### 📁 Structure

```text
springsecuritystateful/
└── src/main/java/com/springsecruitystateful/
    ├── config/
    ├── controller/
    ├── dto/
    ├── entity/
    ├── repo/
    ├── service/
    └── SpringsecuritystatefulApplication.java
```

The project also contains a dedicated `LOGIN_REGISTER_FLOW.md` document.

### 🔐 Security Components

The configuration package contains:

```text
config/
├── CustomAuthenticationSuccessHandler.java
├── CustomUserDetailService.java
├── CustomUserDetails.java
├── DatabaseSeeder.java
└── SecurityConfig.java
```

This demonstrates the use of Spring Security's authentication architecture together with custom user details and a custom authentication success handler.

### 🎯 Concepts Demonstrated

* Spring Security
* `SecurityFilterChain`
* Authentication
* Authorization
* Stateful authentication
* HTTP session
* Security context
* Cookies / session management
* `UserDetails`
* `UserDetailsService`
* Custom authentication success handling
* Password encoding
* Database-backed users
* Protected endpoints
* Role-based access control

### 🌐 Controllers

The application contains separate controllers for different security-related operations:

```text
controller/
├── AdminController.java
├── LoginController.java
└── UserController.java
```

This structure demonstrates separating authentication, user functionality, and administrative functionality.

---

# 3️⃣ Spring Security Stateless — JWT

The third project demonstrates **stateless authentication using JSON Web Tokens (JWT)**.

This approach removes the need for the server to maintain an authentication session for every user. Instead, the client sends a JWT with requests to protected resources.

### 📁 Structure

```text
springsecurityjwt/
└── src/main/java/com/springsecurityjwt/
    ├── config/
    ├── controller/
    ├── dto/
    ├── entity/
    ├── repo/
    ├── service/
    └── SpringsecurityjwtApplication.java
```

The repository also contains a separate frontend and login/registration flow documentation for this implementation.

### 🔐 JWT Security Components

The configuration package contains:

```text
config/
├── CustomUserDetails.java
├── CustomUserDetailsService.java
├── DatabaseSeeder.java
├── JwtAuthenticationFilter.java
└── SecurityConfig.java
```

The presence of `JwtAuthenticationFilter` demonstrates the JWT request-processing layer used to authenticate incoming requests.

### 🎯 Concepts Demonstrated

* Stateless authentication
* JWT authentication
* JWT token generation
* JWT token validation
* JWT authentication filter
* Bearer token authentication
* `SecurityFilterChain`
* `UserDetails`
* `UserDetailsService`
* Password encoding
* Authentication
* Authorization
* Role-based authorization
* Protected REST APIs
* Database-backed authentication
* Stateless session management

---

# 🔄 Authentication Evolution

The main purpose of this repository is to demonstrate the evolution of authentication architecture.

```text
┌──────────────────────┐
│  1. Manual Security  │
│                      │
│ Manual authentication│
│ Password handling    │
│ Custom application   │
│ security logic       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 2. Stateful Security │
│                      │
│ Spring Security      │
│ Session              │
│ SecurityContext      │
│ UserDetails          │
│ Authentication       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ 3. Stateless JWT     │
│                      │
│ JWT Token            │
│ Authentication Filter│
│ Bearer Token         │
│ Stateless APIs       │
└──────────────────────┘
```

---

# 🆚 Stateful vs Stateless

| Feature                | Stateful                     | Stateless JWT                   |
| ---------------------- | ---------------------------- | ------------------------------- |
| Authentication         | Spring Security              | JWT                             |
| Server Session         | Yes                          | No                              |
| Session State          | Server-side                  | Client-side token               |
| Security Context       | Session-based                | Recreated per request           |
| Authentication Token   | Session                      | JWT                             |
| Scalability            | Requires session management  | Easier to scale horizontally    |
| Typical Use            | Traditional web applications | REST APIs / distributed systems |
| Request Authentication | Session/Cookie               | Bearer JWT                      |

---

# 🔑 Important Spring Security Concepts

This repository provides practical examples of several important Spring Security concepts.

### Authentication

Authentication verifies **who the user is**.

```text
Client
   ↓
Login Credentials
   ↓
AuthenticationManager
   ↓
AuthenticationProvider
   ↓
UserDetailsService
   ↓
UserDetails
   ↓
Authenticated User
```

### Authorization

Authorization determines **what an authenticated user is allowed to access**.

```text
Authenticated User
        ↓
      Role
        ↓
 ┌──────┴──────┐
 │             │
USER          ADMIN
 │             │
 ▼             ▼
User APIs    Admin APIs
```

### UserDetails

The repository demonstrates custom user details implementations to adapt application user information to Spring Security's authentication model.

### UserDetailsService

Custom user-detail services are used to retrieve users from the application's persistence layer during authentication.

### Password Encoding

The projects demonstrate password encoding rather than keeping raw passwords in the application database.

### SecurityFilterChain

Spring Security's filter-chain configuration is used in the Spring Security projects to control authentication and authorization behavior.

### JWT Authentication Filter

The stateless implementation contains a dedicated `JwtAuthenticationFilter` responsible for processing JWT authentication on incoming requests.

---

# 🏗️ Common Backend Architecture

The projects follow a layered Spring Boot architecture:

```text
Controller
    ↓
Service
    ↓
Repository
    ↓
Database
```

Security-related processing is integrated around this architecture:

```text
                    Client
                      │
                      ▼
              Security Filter Chain
                      │
                      ▼
              Authentication Layer
                      │
              ┌───────┴────────┐
              ▼                ▼
        UserDetails      Authentication
              │                │
              └───────┬────────┘
                      ▼
                 Controller
                      │
                      ▼
                   Service
                      │
                      ▼
                 Repository
                      │
                      ▼
                  Database
```

---

# 🛠️ Technology Stack

## Backend

* Java 17
* Spring Boot
* Spring Security
* Spring Web MVC
* Spring Data JPA
* Maven
* Lombok

## Database

* PostgreSQL

## Authentication & Security

* Spring Security
* Password Encoding
* UserDetails
* UserDetailsService
* Session-based Authentication
* JWT Authentication
* JWT Authentication Filter
* Role-based Authorization

## Frontend

The repository includes React/Vite frontends for the Manual Security and Stateless JWT projects.

* React
* Vite
* JavaScript
* REST API integration

---

# ⚙️ Running the Projects

Each project is an independent Spring Boot application.

## 1. Clone the Repository

```bash
git clone https://github.com/Harshal14753/Spring-Security.git

cd Spring-Security
```

## 2. Choose a Project

### Manual Security

```bash
cd "1. Manual Security/manualsecurity"
```

### Stateful Security

```bash
cd "2. Spring Security Stateful/springsecuritystateful"
```

### Stateless JWT Security

```bash
cd "3. Spring Security Stateless/springsecurityjwt"
```

## 3. Configure PostgreSQL

Create a PostgreSQL database and configure the database connection in the application's configuration file.

Example:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/your_database
spring.datasource.username=your_username
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

> Use your own database credentials and never commit passwords or secrets to GitHub.

## 4. Run the Application

Using Maven:

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

---

# 🧪 Learning Path

If you are learning Spring Security, this repository can be studied in the following order:

```text
1. Manual Authentication
        ↓
2. Password Encoding
        ↓
3. Spring Security Fundamentals
        ↓
4. UserDetails
        ↓
5. UserDetailsService
        ↓
6. AuthenticationManager
        ↓
7. AuthenticationProvider
        ↓
8. SecurityFilterChain
        ↓
9. Stateful Authentication
        ↓
10. Sessions & Cookies
        ↓
11. Stateless Authentication
        ↓
12. JWT
        ↓
13. JWT Authentication Filter
        ↓
14. Role-Based Authorization
```

---

# 🎯 Learning Objectives

This repository was created to build a strong understanding of:

* How authentication works
* How authorization works
* How Spring Security processes requests
* How passwords should be secured
* How `UserDetails` works
* How `UserDetailsService` loads users
* How authentication providers work
* How security filters work
* How sessions maintain authentication
* How cookies participate in stateful authentication
* How JWT authentication works
* Why REST APIs commonly use stateless authentication
* How role-based authorization protects endpoints
* How to transition from stateful to stateless security

---

# 📌 Project Comparison

| Project                       | Authentication Model | Main Focus                                  |
| ----------------------------- | -------------------- | ------------------------------------------- |
| **Manual Security**           | Custom / Manual      | Understanding authentication fundamentals   |
| **Spring Security Stateful**  | Stateful             | Sessions, SecurityContext & Spring Security |
| **Spring Security Stateless** | Stateless            | JWT & request-based authentication          |

---

# 🔒 Security Notes

Never commit sensitive credentials to the repository.

Use environment variables or local configuration for:

```text
Database credentials
JWT secrets
API keys
Production credentials
```

For production applications, use strong secrets, HTTPS, secure cookie/token handling, appropriate session policies, and carefully designed authorization rules.

---

# 📖 References

* [Spring Security Documentation](https://spring.io/projects/spring-security?utm_source=chatgpt.com)
* [Spring Security GitHub](https://github.com/spring-projects/spring-security?utm_source=chatgpt.com)

---

# 👨‍💻 Author

**Harshal Jambhale**

GitHub: [Harshal14753](https://github.com/Harshal14753?utm_source=chatgpt.com)

---

⭐ If this repository helps you understand Spring Security, consider giving it a star.
