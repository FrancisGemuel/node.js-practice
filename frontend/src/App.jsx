import { useEffect, useState } from 'react';
import api from './api/userApi';
import UserForm from './components/prac3';
import UserList from './components/prac2';

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const loadUsers = async () => {
    const res = await api.get('/users');
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const removeUser = async (id) => {
    await api.delete(
      `/users/${id}`
    );
    loadUsers();
  };

  return (
    <div>
      <h1>  User CRUD </h1>
      <UserForm
        loadUsers={loadUsers}
        editingUser={editingUser}
        setEditingUser={setEditingUser}
      />
      <UserList
        users={users}
        removeUser={removeUser}
        setEditingUser={setEditingUser}
      />
    </div>
  );
}

export default App;