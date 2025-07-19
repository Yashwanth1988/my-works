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

  const [usersList, setUsersList] = React.useState(users);
  const [isAscending, setIsAscending] = React.useState(true);

  const handleNameSort = () => {
    if (users && users.length > 0) {
      const sortedUsers = [...users].sort((a: any, b: any) => {
        if (isAscending) {
          return a.name.localeCompare(b.name);
        } else {
          return b.name.localeCompare(a.name);
        }
      });
      console.log('Sorted Users:', sortedUsers);
      setUsersList(sortedUsers);
      setIsAscending(!isAscending);
    }
  }

  React.useEffect(() => {
    if (users && users.length > 0) {
      setUsersList(users);
    }
  }, [users]);

  return (
    <div className="text-left">
      <h1 className="text-2xl font-bold mb-4">Home Page</h1>
      <div>
       
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th onClick={handleNameSort} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {usersLoading && <p>Loading users...</p>}
            {usersError && <p>Error loading users: {usersError}</p>}
            {usersList && usersList.map((user: any) => (
              <tr key={user.id}>
                <td className="px-6 py-4 text-left whitespace-nowrap">{user.id}</td>
                <td className="px-6 py-4 text-left whitespace-nowrap">{user.name}</td>
                <td className="px-6 py-4 text-left whitespace-nowrap">{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <button
        className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-700 ml-2 mt-4"
        onClick={() => dispatch(fetchUsersAsync())}>Fetch Users</button>
    </div>
  );
};
const About = () => <h1 className="text-2xl font-bold">About Page</h1>;

const App = () => {
  return (
    <div className="p-4 border rounded shadow-lg">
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