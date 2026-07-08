import { useState, useEffect } from "react";
import api from '../api/userApi';
import UserForm from "./UserForm";
import UserList from "./UserList";

function App() {
    const [users, setUsers] = useState([]);
    const [editingUser, setEditingUser] = useState(null);

    const loadUsers = async () => {
        const res = await api.get('/users')
        setUsers(res.data)
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const removeUser = async (id) => {
        await api.delete(`/users/${id}`);
        loadUsers();
    };

    return (
        <div>
            <h1>CRUD DB</h1>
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
};

export default App;