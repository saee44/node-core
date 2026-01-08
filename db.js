
console.log("hello")

// loaded mysql2 package
const mysql= require('mysql2')
console.log("loaded");

//created object for connect
const db =mysql.createConnection({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME
})

console.log("connected");



//to connect to the database
db.connect((err)=>{
    if(err){
        console.log(err);
        
    }else{
        console.log("database connected");
    }
})


module.exports =db;