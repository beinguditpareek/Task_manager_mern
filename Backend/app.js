const express = require('express');
const { registerUser, loginUser, logoutUser } = require('./src/controllers/user.auth.controller');
const { AuthUser } = require('./src/middlewares/task.auth.middleware');
const { createTask, updateTask, getTasks, deleteTask } = require('./src/controllers/task.controller');
const cookieParser = require("cookie-parser");
const cors = require('cors')

const app = express();
app.use(cookieParser()); 


app.use(express.json())
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.post('/signup',registerUser)
app.post('/login',loginUser)
app.post('/logout',logoutUser)

// task

app.post('/task/create',AuthUser,createTask)
app.put('/task/update/:id',AuthUser,updateTask)
app.get('/task/all',AuthUser,getTasks)
app.delete('/task/delete/:id',AuthUser,deleteTask)

module.exports=app