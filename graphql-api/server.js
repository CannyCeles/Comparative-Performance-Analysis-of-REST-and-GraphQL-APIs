const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const { Pool } = require("pg");
require("dotenv").config();

const port = process.env.PORT || 5000;

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

const typeDefs = `#graphql
  type College {
    id: ID!
    name: String!
  }

  type Stream {
    id: ID!
    name: String!
    college: College!
  }

  type Student {
    id: ID!
    name: String!
    age: Int!
    email: String!
    gpa: Float!
    graduation_year: Int!
    stream: Stream!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }
`;

const resolvers = {
  Query: {
    students: async () => {
      const result = await pool.query("SELECT * FROM students");
      return result.rows;
    },
    student: async (_, { id }) => {
      const result = await pool.query("SELECT * FROM students WHERE id = $1", [id]);
      return result.rows[0];
    }
  },
  Student: {
    stream: async (parent) => {
      const result = await pool.query("SELECT * FROM streams WHERE id = $1", [parent.stream_id]);
      return result.rows[0];
    }
  },
  Stream: {
    college: async (parent) => {
      const result = await pool.query("SELECT * FROM colleges WHERE id = $1", [parent.college_id]);
      return result.rows[0];
    }
  }
};

const server = new ApolloServer({
  typeDefs,
  resolvers
});

startStandaloneServer(server, {
  listen: { port }
}).then(({ url }) => {
  console.log(`GraphQL API running on: ${url}`);
});
