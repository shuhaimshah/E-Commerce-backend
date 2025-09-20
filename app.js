const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));


const userRoute = require("./routes/userRoute");
const productRoute = require("./routes/productRoute");


app.use("/api/v2",userRoute);
app.use("/api/v2",productRoute);


module.exports = app;