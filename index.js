const app = require("./app");
const dataBaseConnection = require("./config/databaseconnection");
const dotenv = require("dotenv");
dotenv.config({path:"./config/config.env"});


dataBaseConnection();


app.listen(process.env.PORT,()=>{
    console.log(`server is running on prort ${process.env.PORT}`);
})
