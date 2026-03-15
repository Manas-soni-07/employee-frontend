import { useNavigate } from 'react-router-dom'
import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'

function Login() {
    
    const [userName,setUserName] = useState("")
    const [password,setPassword] = useState("")

    const {login} = useContext(AuthContext)

    const navigate = useNavigate()

    const handleSubmit=(e)=>{
        e.preventDefault()
        const result = login(userName,password)
        if(result){
            navigate('/list')
        }
        else{
          alert("Invalid username or password")
        }
    };


  return (
    <div className='flex justify-center items-center h-screen'>

      <form action="" onSubmit={handleSubmit} className='border p-6 rounded w-80'>

          <h1 className='text-center font-bold text-xl mb-3'>Login</h1>

          <div className="mb-3">
            <label htmlFor="username" className='block mb-1 font-medium' >User Name</label>
            <input type="text" id='username' className='border w-full p-2 rounded' placeholder="testuser" value={userName} onChange={(e)=>setUserName(e.target.value)}/>
          </div>

          <div className="mb-3">
            <label htmlFor="password" className='block mb-1 font-medium'>Password</label>
            <input type="password" id='password' className='border w-full p-2 rounded' placeholder='Test123' value={password} onChange={(e)=>setPassword(e.target.value)}/>
          </div>

          <button className='bg-blue-500 text-white w-full py-2 rounded'>Login</button>
       </form>      
    </div>
  )
}

export default Login