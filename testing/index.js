import { JSONPlaceholderSDK } from 'naeemkhania-json-placeholder-sdk';

const sdk = new JSONPlaceholderSDK();

// Fetch a todo by ID
const todo = await sdk.fetchTodo(3);
console.log(todo);