import { useState, useEffect } from 'react';
import api from '../api/userApi';

function UserForm({ loadUsers, editingUser, setEditingUser }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const submit = async () => {
        if (!name.trim() && !email.trim()) {
            return;
        }
        if (editingUser) {
            await api.put(
                `/users/${editingUser.id}`,
                {
                    name,
                    email
                }
            );
            setEditingUser(null);
        } else {
            await api.post('/users', {
                name,
                email
            });
        }
        setName('');
        setEmail('');
        loadUsers();
    };

    useEffect(() => {
        if (editingUser) {
            setName(editingUser.name);
            setEmail(editingUser.email);
        }
    }, [editingUser]);

    return (
        <>
            <input
                placeholder="Name"
                value={name}
                onChange={(e) =>
                    setName(e.target.value)
                }
            />
            <input
                placeholder="Email"
                value={email}
                onChange={(e) =>
                    setEmail(e.target.value)
                }
            />
            <button onClick={submit}>
                {editingUser ? 'Update User' : 'Add User'}
            </button>
        </>
    );
}

export default UserForm;