const pool = require('../db');

//Users crud
const getUsers = async (req, res) => {
    try {
        const result =
            await pool.query(
                'SELECT * FROM users ORDER BY id'
            )
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const getUser = async (req, res) => {
    try {
        const { id } = req.params;
        const result =
            await pool.query(
                'SELECT * FROM users WHERE id=$1',
                [id]
            )
        if (result.rows.length === 0) {
            return res.status(400).json({
                message: 'User not found'
            })
        };
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
};

const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        const result =
            await pool.query(
                'INSERT INTO users(name,email) VALUES($1,$2)',
                [name, email]
            )
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}



const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        const result =
            await pool.query(
                'UPDATE users SET name=$1,email=$2 WHERE id=$3 RETURNING *',
                [name, email, id]
            );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query(
            'DELETE FROM users WHERE id=$1',
            [id]
        );
        res.json({
            message: 'User deleted'
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
};
