//logic area
const db= require("../db")

//API to add user
function addUser(req,res){
    const query="insert into users(name)values (?)"
    db.query(query,[req.body.name],(err,result)=>{
        if(err){
            console.log("err")
        }
        else{
            res.send()
        }
    })
}

//API to fetch all users
function getUser(req,res){
    const query="select * from users"
    db.query(query,(err,result)=>{
        if(err){
            console.log("error")
        }
        else{
            res.json(result)
        }
    })
}

//API to Update users through params 
//params are the data that is send with the url 
function updateUser(req,res){
    const query="update users set name=? where id=?"
    db.query(query,[req.body.name,req.params.id],(err,result)=>{
        if(err){
            console.log("err")
        }
        else{
            res.send("Update route hit")
        }
    })

}

//API to delete user by id 
function deleteUser(req,res){
    const query="delete from users where id=?"
    db.query(query,[req.body.id],(err,result)=>{
        if(err){
            console.log("err")
        }
        else{
            res.send("deleted")
        }
    })

}

module.exports={addUser,getUser,updateUser,deleteUser};

