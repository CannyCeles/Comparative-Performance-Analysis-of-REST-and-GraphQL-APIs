const express = require("express");
const { createHandler } = require("graphql-http/lib/use/express");
const { makeExecutableSchema } = require("@graphql-tools/schema");
const { Pool } = require("pg");
require("dotenv").config();

const port = 5001;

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

const schema = makeExecutableSchema({
  typeDefs,
  resolvers
});

const app = express();
app.use(express.json());

app.all("/graphql", createHandler({ schema }));

app.listen(port, () => {
  console.log(`graphql-http running on port ${port}`);
});
