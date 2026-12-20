const express=require('express');
const app=express();
const cookieParser=require('cookie-parser');
const cors=require('cors');
const auth=require('./src/routes/auth.route')
const project=require('./src/routes/projectRoutes')
const github=require('./src/routes/github.routes')
// const mentorApplication=require('./src/routes/mentorApplication.route')
const profile=require("./src/routes/profileRoute")
const message=require("./src/routes/message.route");
const errorHandler = require('./src/middlewares/errorHandler.middleware');
const user=require('./src/routes/user.routes')

app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}))
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth',auth)
app.use('/api/project',project)
app.use('/api/auth',github)
app.use('/api/user',user)
app.use('/api/user',profile)
app.use('/api/user',message)

app.use(errorHandler);

app.get('/',(_,res)=>{
    res.send("Server is running");
});

module.exports=app;