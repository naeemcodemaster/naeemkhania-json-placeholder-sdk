import todos from './api/todos.js';
import type { IFetchTodo } from './interface.js';
export class JSONPlaceholderSDK{
    fetchTodo = async(todoIndex: number) => {
        try {
           const { data } = await todos.fetchTodo(todoIndex);
           return data as IFetchTodo;
        } catch (error) {
            console.error('Error fetching todo:', error);
            throw error;
        }

    }
}