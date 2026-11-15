require("dotenv").config()
const app=require('./app')
const connectdb=require('./src/config/DB.config')
const { default: webSocketConnection } = require("./src/socket/Socket")
const adminCheck=require('./src/utils/adminCheck')
const http = require("http");

async function startServer() {
  try {
    const server = http.createServer(app); 
    webSocketConnection(server);
    await connectdb();        
    await adminCheck();       
    server.listen(5000, () => {
      console.log("server is on");
    });
  } catch (err) {
    console.log("error in starting server:", err);
    process.exit(1);
  }
}

startServer();