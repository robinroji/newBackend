
const userModel = require('../Model/userModel')
const bcrypt = require('bcrypt')


const securePassword =async (pass)=>{
   const  hashPass = await bcrypt.hash(password,10)
    return hashPass
}

const register = async (req,res)=>{
    try {
        console.log('entered',req.body)
        const newPass = securePassword(req.body.password)
        console.log('the new pass is ',newPass)
        const newUser = new userModel({
            name:req.body.name,
            email:req.body.email,
            password:newPass
        })

        const uniqueEmail = await userModel.findOne({email:email})

        if(uniqueEmail){
            res.json(false)
        }else{
            await newUser.save()
            res.json(true)
        }
        

    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    register
}