function UserList({ users, removeUser, setEditingUser }) {
    return (
        <>
            {users.map(user => (
                <div key={user.id}>
                    {user.name}
                    {' - '}
                    {user.email}
                    <button onClick={() => removeUser(user.id)} >
                        Delete
                    </button>
                    <button onClick={() => setEditingUser(user)}>
                        Edit
                    </button>
                </div>
            ))}
        </>
    );
}

export default UserList;