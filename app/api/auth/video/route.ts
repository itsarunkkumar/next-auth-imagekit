import { authOptions } from "@/lib/auth";
import { connectionDatabase } from "@/lib/db";
import Video, { IVideo } from "@/models/Video";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(){
    try {
        await connectionDatabase()
        const videos = await Video.find({}).sort({createdAt: -1}).lean();

        if(!videos || videos.length === 0){
            return NextResponse.json([], {status:200})
        }


        return NextResponse.json(videos);

    } catch (error) {
        return NextResponse.json(
            {error:"Failed to fetch the videos"},
            {status:500}
        )
    }
}


export async function POST(request:NextRequest){
    try {
        let session = await getServerSession(authOptions);
        if(!session){
                return NextResponse.json(
                {error:"Unauthorise user"},
                {status:401}
            )
        }

        await connectionDatabase();
        const body:IVideo = await request.json();

        if(!body.title || !body.description || !body.videoUrl || !body.thumbnailUrl){
            return NextResponse.json(
                {error:"Missing filed is required"},
                {status:400}
            )
        }

        const videData  ={
            ...body,
            controls: body?.controls ?? true,
            tranformation:{
                height:1920,
                width:1080,
                quality:body.transfformation?.quality ?? 100,
            }
        }
        const newVideo = await Video.create(videData);
        return NextResponse.json(newVideo)

    } catch (error) {
        return NextResponse.json(
            {error:"Failed to create the video"},
            {status:500}
        )
    }
}