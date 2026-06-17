const express = require ('express')
const app = express()
const userController = require('./Controller/log')
const mongoose = require('mongoose')

mongoose.connect(' mongodb://127.0.0.1:27017/TrialApp')
.then((result) => {
        console.log('mongodb connected',result)
    }).catch((err) => {
        console.log('its error',err)
    });

app.use('/login',userController.register)
    


app.listen(3000,()=>{
    console.log('server running')
})