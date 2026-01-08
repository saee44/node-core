//tell where to go
//small section of routes 
const express=require('express')

//creates small route groups like mini app
const router =express.Router()

const userController= require('../controllers/userController')

//accroding to the req type API's will get called
router.get("/getUser" ,userController.getUser)
router.post("/addUser",userController.addUser)
router.put("/updateUser/:id",userController.updateUser)
router.delete("/deleteUser",userController.deleteUser)

module.exports=router;