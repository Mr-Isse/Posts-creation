import { readData } from "@/helper/util";
import { NextResponse } from "next/server";
import { writeData } from "@/helper/util";

export async function GET(request) {
    const getData= await readData();
    return NextResponse.json(getData, {status: 200});
}

export async function POST(request) {
    const Posts= await readData();
    const {title,body}= await request.json();
    const newPost={
        id: Posts.length + 1,
        title,
        body
    }
    Posts.push(newPost);
    await writeData(Posts);
    return NextResponse.json(newPost, {status: 201});
}