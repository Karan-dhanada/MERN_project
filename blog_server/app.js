const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')

const app = express()
const db = require('./db')
const userRoute = require('./routes/userApi')
app.use(bodyParser.json())
app.use(cors())

app.use('/api/user',userRoute)
const port = process.env.PORT || 5000

app.get('/',(req,res)=>{
    res.send("Hello welcome to the server");
})

app.listen(port,()=>{
    console.log(`server is running on port:${port}`);
})