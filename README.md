# Node.js GraphQL Server (Restify Version)

![Node.js](https://img.shields.io/badge/node-%3E%3D22-green)
![GraphQL](https://img.shields.io/badge/graphql-16.x-blue)
![Restify](https://img.shields.io/badge/restify-11.x-orange)
![GraphiQL](https://img.shields.io/badge/graphiql-embedded-yellow)
![Render](https://img.shields.io/badge/render-deployed-brightgreen)

Minimal one-file GraphQL server built on **pure Node.js**, **Restify**, and **graphql-js**, with an embedded GraphiQL UI.

- Uses **Restify** as an API-focused HTTP framework  
- **graphql-js** as the execution engine  
- No external GraphQL frameworks or adapters  
- Built-in Restify body parsing  
- Easy to extend with auth, logging, or additional REST endpoints

---

## Run Locally

1. Install dependencies:

```
npm install
```

2. Run the server:

```
npm run dev
```

3. Open GraphiQL:

[http://localhost:8080/](http://localhost:8080/)

---

## Endpoints

| Path       | Method | Description                     |
|------------|--------|---------------------------------|
| `/graphql` | POST   | Main GraphQL endpoint           |
| `/`        | GET    | GraphiQL UI for interactive use |

---

## GraphQL Queries (Examples)

### 1. Hello query

```
{
  hello
}
```

### 2. Get all users

```
{
  users {
    id
    name
    email
  }
}
```

### 3. Get a single user by ID

```
{
  user(id: "2") {
    id
    name
    email
  }
}
```

---

## GraphQL Mutation

### Send a message

```
mutation {
  sendMessage(message: "Hello world!") {
    message
    timestamp
  }
}
```

---

## Curl Examples

### Query Hello

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ hello }\"}"
```

### Query All Users

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ users { id name email } }\"}"
```

### Query Single User

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ user(id: \\\"2\\\") { id name email } }\"}"
```

### Mutation: Send Message

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"mutation { sendMessage(message: \\\"Hello from curl\\\") { message timestamp } }\"}"
```

---

## Features

- **GraphQL Queries**: `hello`, `users`, `user(id: ID)`
- **GraphQL Mutation**: `sendMessage(message: String)`
- Interactive **GraphiQL UI** at `/`
- Runs on **pure Node.js HTTP** with **Restify**
- Fully written in **TypeScript**
- Fully deployable on **Render.com**

---

## Technology Stack

- **Node.js >=22** – JavaScript runtime
- **Restify 11.x** – API-first HTTP framework
- **graphql 16.x** – Official GraphQL execution engine
- **GraphiQL** – Embedded interactive IDE
- **TypeScript** – Strict typing and compile-time safety
- **Render.com** – Zero-config deployment

---

## Notes

This project intentionally avoids higher-level GraphQL frameworks
(Apollo, Yoga, Mercurius, etc.) to demonstrate how GraphQL can be
implemented directly on top of **Restify** using only **graphql-js**
and the Node.js runtime.

It is intended as a **minimal reference implementation** and a
foundation for more advanced API architectures.

---

## Deploy in 10 seconds

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)
