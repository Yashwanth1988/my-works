import React from 'react';
import { Route, Link, Routes } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementAsync } from '../features/slices/counterSlice';
import { fetchUsersAsync } from '../features/slices/usersSlice';

const Home = () => {
  const count = useSelector((state: any) => state.counter.value);

  const users = useSelector((state: any) => state.users.users);
  const usersLoading = useSelector((state: any) => state.users.loading);  
  const usersError = useSelector((state: any) => state.users.error);  
  const dispatch = useDispatch();


  console.log('Users:', users);

  return (
    <div className="text-center">
      <div>
        {usersLoading && <p>Loading users...</p>}
        {usersError && <p>Error loading users: {usersError}</p>}
        {users && users.length > 0 && (
          <ul className="list-disc list-inside">
            {users.map((user: any) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </div>
      <h1 className="text-2xl font-bold">Home Page</h1>
      <p className="text-xl">Count: {count}</p>
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
        onClick={() => dispatch(increment())}
      >
        Increment
      </button>
      <button
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-700 ml-2"
        onClick={() => dispatch(decrement())}
      >
        Decrement
      </button>
      <button
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700 ml-2"
        onClick={() => dispatch(incrementAsync())}
      >
        Increment Async
      </button>
      <button
        className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-700 ml-2"
        onClick={() => dispatch(fetchUsersAsync())}>Fetch Users</button>
    </div>
  );
};
const About = () => <h1 className="text-2xl font-bold">About Page</h1>;

const App = () => {
  return (
    <div className="p-4 border rounded shadow-lg max-w-md mx-auto">
      <nav className="mb-4 text-red-500">
        <Link className="text-blue-500 hover:underline pr-2 mr-10" to="/">Home</Link> | 
        <Link className="text-blue-500 hover:underline pl-4 ml-10" to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
};

export default App;