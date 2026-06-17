import React, { useState } from 'react'
import axios from 'axios'

const Home = () => {

     const [data,setData] = useState({
                            name:'',
                            email:'',
                            password:''
    })


const submit = async (e)=>{
    e.preventDefault()
    try {
        const result = await axios.post('http://localhost:3000/login',data)
        console.log('the result is ',result)
        
    } catch (error) {
        console.log('the error is ',error)
        
    }
}

   
    const giveName = (e)=>{
        setData({...data,
            name:e.target.value
        })
    }

    const giveEmail =(e)=>{
        setData({...data,
            email:e.target.value
        })
    }

    const givePassword = (e)=>{
        setData({...data,
            password:e.target.value
        })
    }


  return (
    <div>
      <form  onSubmit={submit} method='post' >
        <div>
            <label>Name: </label>
            <input type='text' placeholder='Enter your name   ' onChange={giveName} />
        </div>

    <div>
            <label>Email: </label>
            <input type='email' placeholder='Enter your email' onChange={giveEmail} />
        </div>

        <div>
            <label>Password: </label>
            <input type='password' placeholder='Enter your password' onChange={givePassword} />
        </div>

        <button type='submit' >
            Enter
        </button>

       </form  >
    </div>
  )
}

export default Home
