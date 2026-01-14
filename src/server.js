import dotenv from "dotenv";
dotenv.config()
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { dbConnect } from "../config/db.config.js";
import { todoModel } from "./models/todo.models.js";

dbConnect()

const schema = `
  type Todo {
    id: ID!
    title: String!
    completed: Boolean!
  }

  type Query {
    todos: [Todo!]!
    todo(id: ID!): Todo
  }

  input UpdateTodoInput {
    title: String
    completed: Boolean
  }

  type Mutation {
    addTodo(title: String): todoResponse!
    updateTodo(id: ID!, data: UpdateTodoInput!): Todo!
    deleteTodo(id: ID!): todoResponse!
  }

  type todoResponse {
    message: String!
    status: Int!
  }
`;

const resolvers = {
    Query: {
        async todos() {
            let todos = await todoModel.find()
            return todos
        },
        todo: async (_, { id }) => {
            return await todoModel.findById(id);
        }

    },
    Mutation: {
        async addTodo(_, data) {
            await todoModel.create(data)
            return { message: 'Todo create successfully', status: 201 }
        },

        updateTodo: async (_, { id, data }) => {
            const todo = await todoModel.findById(id);
            if (!todo) throw new Error('Todo topilmadi');

            if (data.title !== undefined) todo.title = data.title;
            if (data.completed !== undefined) todo.completed = data.completed;

            await todo.save();
            return todo;
        },

        deleteTodo: async (_, { id }) => {
            const todo = await todoModel.findById({ _id: id });
            if (!todo) throw new Error('Todo topilmadi');
            await todoModel.deleteOne({ _id: id })
            return { message: 'Todo create successfully', status: 200 }
        }
    },
};



const app = new ApolloServer({ typeDefs: schema, resolvers: resolvers });

const PORT = process.env.PORT || 3000
const { url } = await startStandaloneServer(app, {
    listen: { port: PORT },
});

console.log(`🚀 Server ishga tushdi: ${url}`);