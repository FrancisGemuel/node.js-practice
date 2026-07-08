function UserList({ users, removeUser, setEditingUser }) {
    return (
        <>
            {users.map(user => (
                <div key={user.id}>
                    {user.name}
                    {' - '}
                    {user.email}
                    <button onClick={() => removeUser(user.id)}>
                        delete
                    </button>
                    <button onClick={() => setEditingUser(user)}>
                        edit
                    </button>
                </div>
            ))}
        </>
    );
};

export default UserList;