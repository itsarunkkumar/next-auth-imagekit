"use client"
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'

function loginPage() {

  const [email, setEmail] = useState("");
  const [password , setpassword] = useState("");

  const router = useRouter();

  const handleSubmit = async (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = await signIn("credentials", {
      email,
      password,
      redirect:false,
    });

    if(result?.error){
      console.log(result.error);
    }else{
      router.push("/")
    }

  }

  return (
    <div>
      <h1>loginPage</h1>
      <form action="" onSubmit={handleSubmit}>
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
        <button type='submit'>Login</button>
      </form>

      <div>
        <button onClick={() => signIn("google")}>Sign in with google</button>
        <p>Don't have an account?</p><button onClick={() => router.push("/register")}>Register</button>
      </div>
    </div>
  )
}

export default loginPage