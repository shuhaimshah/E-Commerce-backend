const mongoose = require("mongoose");


const dataBaseConnection = ()=>{
   try {
     mongoose.connect(process.env.DB_URI)
    .then((data) => console.log(`connect with database ${data.connection.host}`))
    .catch((err) => console.log(err))
    
    
   } catch (error) {
    console.log(error.message);
    
    
   }

}

module.exports = dataBaseConnection;