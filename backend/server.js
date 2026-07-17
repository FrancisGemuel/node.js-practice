require('dotenv').config();
const express = require('express');
const cors = require('cors');

//userRoutes
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);
app.listen(process.env.PORT, () => {
    console.log(
        `Server running on port ${process.env.PORT}`
    )
})