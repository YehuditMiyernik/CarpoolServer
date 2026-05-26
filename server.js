require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./config/dbConn');
const app = express();
const errorHandler = require('./middleware/errorHandler');
connectDB();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/auth', require('./routes/authRouter'))
// app.use('/api', (req, res, next) => {
//     res.status(404).json({ message: "Route not found" });
// }); 
app.use(errorHandler);

mongoose.connection.once('open', () => {
    app.listen(PORT, () => console.log(`server running on port ${PORT}`))
})

mongoose.connection.on('error', (err) => {
    console.log(err)
});