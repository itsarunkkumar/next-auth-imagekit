"use client"
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

function registerPage() {

    const  [email, setEmail] = useState('')
    const  [password, setpassword] = useState('')
    const  [confirmpassword, setconfirmpassword] = useState('')

    const router  = useRouter();

    const handleSubmit = async (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(password !== confirmpassword){
            alert("Password is not match");
            return false;
        }

        try {
            const res = await fetch("api/auth/register",{
                method:"POST",
                headers:{
                    "Content-Type":"Application/json",
                },
                body:JSON.stringify({
                    email,
                    password
                }),
            })

            const data = await res.json();
            if(!res.ok){
                throw new Error(data.error || "Registration failed")
            }

            console.log(data);
            router.push("/login")

        } catch (error) {
            console.log(error)
        }

    }

  return (
    <div>
        <h1>Register</h1>
        <form action="">
            <input type="email" 
            placeholder='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            />

            <input type="password" 
            placeholder='password'
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            />

            <input type="password" 
            placeholder='confirm password'
            value={confirmpassword}
            onChange={(e) => setconfirmpassword(e.target.value)}
            />

            <button type='submit'>Register</button>
        </form>

        <div>
            <p>Already have an account? <a href='/login'></a></p>
        </div>

    </div>
  )
}

export default registerPage