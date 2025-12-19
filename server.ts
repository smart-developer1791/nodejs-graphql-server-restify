import restify from 'restify';
import { graphql, buildSchema } from 'graphql';

/*
|--------------------------------------------------------------------------
| GraphQL Schema
|--------------------------------------------------------------------------
| Defines the GraphQL API contract:
| - Query types available to clients
| - Mutation operations
| - Object types and their fields
|
| This schema is executed by graphql-js directly,
| without any framework-specific abstractions.
*/
const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Message {
    message: String!
    timestamp: String!
  }

  type Query {
    hello: String!
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    sendMessage(message: String!): Message!
  }
`);

/*
|--------------------------------------------------------------------------
| In-Memory Data Store
|--------------------------------------------------------------------------
| Simple in-memory dataset used to keep the example
| fully self-contained and dependency-free.
|
| In real applications this would be replaced by:
| - a database
| - an external API
| - or a service layer
*/
const USERS = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' },
  { id: '3', name: 'Carol', email: 'carol@example.com' },
];

/*
|--------------------------------------------------------------------------
| Root Resolvers
|--------------------------------------------------------------------------
| Maps GraphQL fields to resolver functions.
|
| Each resolver returns either:
| - a plain value
| - an object
| - or a Promise
|
| graphql-js will automatically resolve Promises.
*/
const root = {
  hello: () => 'Hello from GraphQL!',

  users: () => USERS,

  user: ({ id }: { id: string }) =>
    USERS.find(user => user.id === id),

  sendMessage: ({ message }: { message: string }) => ({
    message,
    timestamp: new Date().toISOString(),
  }),
};

/*
|--------------------------------------------------------------------------
| Embedded GraphiQL UI
|--------------------------------------------------------------------------
| A minimal, dependency-free GraphiQL setup served
| as a static HTML page.
|
| This allows interactive exploration of the GraphQL API
| directly from the browser at `/`.
*/
const graphiqlHTML = `
<!DOCTYPE html>
<html>
  <head>
    <title>Node.js GraphQL Server</title>
    <link href="https://unpkg.com/graphiql@2.2.0/graphiql.min.css" rel="stylesheet" />
  </head>
  <body style="margin:0;height:100vh">
    <div id="graphiql" style="height:100vh"></div>

    <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/graphiql@2.2.0/graphiql.min.js"></script>

    <script>
      const fetcher = params =>
        fetch('/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params),
        }).then(res => res.json());

      ReactDOM.render(
        React.createElement(GraphiQL, { fetcher }),
        document.getElementById('graphiql')
      );
    </script>
  </body>
</html>
`;

/*
|--------------------------------------------------------------------------
| Restify Server Setup
|--------------------------------------------------------------------------
| Creates a Restify HTTP server.
|
| Restify is designed for API-first services and
| performs strict validation of handler signatures.
*/
const server = restify.createServer({
  name: 'restify-graphql-server',
});

/*
|--------------------------------------------------------------------------
| Plugins
|--------------------------------------------------------------------------
| Restify provides its own built-in body parser.
|
| This middleware parses JSON request bodies and
| exposes them as `req.body`.
*/
server.use(restify.plugins.bodyParser());

/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
*/

// GraphiQL UI endpoint
// Async handler with exactly two arguments (req, res)
// as required by Restify.
server.get('/', async (_req, res) => {
  res.header('Content-Type', 'text/html');
  res.sendRaw(graphiqlHTML);
});

// Main GraphQL endpoint
// Executes incoming GraphQL queries using graphql-js.
server.post('/graphql', async (req, res) => {
  const { query, variables } = req.body ?? {};

  const result = await graphql({
    schema,
    source: query,
    rootValue: root,
    variableValues: variables,
  });

  res.send(result);
});

/*
|--------------------------------------------------------------------------
| Start Server
|--------------------------------------------------------------------------
| Starts the HTTP server and listens on port 8080.
*/
server.listen(8080, () => {
  console.log('🚀 Server running at http://localhost:8080/');
});
