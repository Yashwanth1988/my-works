import { User } from '../types/User';

// Simulate an API call to fetch users
export const fetchUsersApi = () => {
    return fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json()).then(data => {
            return data as User[];
        })
        .catch(error => {           
            throw new Error('Failed to fetch users: ' + error.message);
        }); 
};