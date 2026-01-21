const express = require('express')

const User = require('../models/user')

const router = express.Router()

router.post('/addUser',async(req,res)=>{

    try{
      const user_info = new User({
      user_name: req.body.name,
      user_email: req.body.email,
      user_doB: req.body.date,
      gender: req.body.gender,
      })

      const saveUser = await user_info.save()
      res.json(saveUser)
    }
    catch(error){
     console.log("Error Occured while storing the data");
     res.status(500).json({ message: "Error occurred while storing the data" });
    }

})

router.get('/viewInfo',async(req,res)=>{
  try{
     const userInfo = await User.find()
     res.json(userInfo)
  }
  catch(error){
    res.status(500).json('Error:',error);
  }
})

router.get('/singleuser/:userid',async(req,res)=>{
  try {
    const uid = req.params.userid;
    const userInfo = await User.findById(uid);
    res.json(userInfo);

  } catch (error) {
    res.status(500).json('error:',error);
  }
})

module.exports = router