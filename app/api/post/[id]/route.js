import { readData, writeData } from "@/helper/util";
import { NextResponse } from "next/server";





export async function GET(request, { params }) {
    const PostDat= await readData();
    const {id}= await params;
    const post= PostDat.find((p)=>p.id===parseInt(id));
    if(!post){
        return NextResponse.json({message:"Post Not Found"}, {status:404});
    }
    return NextResponse.json(post);

}

export async function PUT(request, { params }) {
    const Posts= await readData();
    const {id}= await params;
    const postIndex= Posts.findIndex((p)=>p.id===parseInt(id));
    if(postIndex===-1){
        return NextResponse.json({message:"Post Not Found"}, {status:404});
    }
    const {title, body} = await request.json();
    Posts[postIndex]={
        ...Posts[postIndex],
        title,
        body
    }

    await writeData(Posts);
    return NextResponse.json(Posts[postIndex], {status:200});
}


export async function DELETE(request, { params }) {
    const Posts= await readData();
    const {id}= await params;
    const postIndex= Posts.findIndex((p)=>p.id===parseInt(id));
    if(postIndex===-1){
        return NextResponse.json({message:"Post Not Found"}, {status:404});
    }
    Posts.splice(postIndex, 1);
    await writeData(Posts);
    return NextResponse.json({message:"Post Deleted Successfully"}, {status:200});
}