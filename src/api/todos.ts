import axios from 'axios';
import config from '../config.js';
export default {
    fetchTodo: async (todoIndex: number) => {
        return await axios.get(`${config.JSON_PLACEHOLDER_BASE_URL}/todos/${todoIndex}`);
        
    }
}