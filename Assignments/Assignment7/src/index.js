const express = require('express')
const dotenv = require('dotenv')
const app = express()
dotenv.config()
const PORT = process.env.PORT || 8000

const authenticate = require('./middleware/auth.middleware')

app.use(express.json())

//-------------login routes-------------------------------------
const login = require('./routes/login.route')
app.use('/login', login);

//-------------user routes--------------------------------------
const user = require('./routes/user.route')
app.use('/user', user);

//----------------Module routes------------------------------------
const modul = require('./routes/module.route')
app.use('/module', authenticate, modul);

//----------------Course routes------------------------------------
const course = require('./routes/course.route')
app.use('/course', authenticate, course);



app.listen(PORT , () => {
    console.log('Server is running of Port : ' , process.env.PORT);
})