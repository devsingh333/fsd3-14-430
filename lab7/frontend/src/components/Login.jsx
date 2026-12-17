import React from 'react'
import { useState } from 'react'

const Login = () => {
    const[username,setUsername] = useState("");
    const[password,setPassword] = useState("");

  return (
    <div>
      <form action="">
        <input type="text" 
        name="username" 
        value={username}
        placeholder="Enter username" 
        onChange={(e)=>setUsername(e.target.value)}/>

        <input type="text" 
        name='password' 
        placeholder='enetr password' />
        
        <button>Login</button>
      </form>

    </div>
  )
}

export default Login
