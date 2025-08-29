import { connectionDatabase } from "@/lib/db";
import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request:NextRequest){
    
    try {

        const {email, password}  = await request.json();
        if(!email || !password){
            return NextResponse.json(
                {error: "Email and passowrd required"},
                {status: 400}
            );
        }

        await connectionDatabase()

        const existingUser =  await User.findOne({email: email});
        if(existingUser){
            return NextResponse.json(
                {error: "User Already Register"},
                {status: 400}
            )
        }

        await User.create({
            email,
            password
        })

        return NextResponse.json(
            {message:"User Register Success"},
            {status: 200}
        )
        
    } catch (error) {
        console.error('Register Error');
        return NextResponse.json(
            {message:"Failed to Register"},
            {status: 400}
        )
    }
    
}
