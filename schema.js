import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  type University {
    id: ID!
    name: String
    location: String
  }

  type Course {
    id: ID!
    name: String
    instructor: String
    category: String
  }

  type Student {
    id: ID!
    firstName: String
    lastName: String
    email: String
    university: University
    courses: [Course]
  }

  type Query {
    students: [Student]
    student(id: ID!): Student
    courses: [Course]
  }
`;
