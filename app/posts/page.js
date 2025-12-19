import React from 'react';
import List from './_components/List';
import Link from 'next/link';

const PostPage = async() => {
  const posts= await fetch('http://localhost:3000/api/post');
  const postData= await posts.json(); 
  return (
    <div className="mx-3 my-2 ">
      <h1 className=" text-xl font-medium">Post Page Information</h1>
      <div className="flex justify-between items-center my-3 ">
      <p className="text-xl font-medium text-gray-600">All posts are displayed here.</p>
      <Link href={'/posts/new'} className=" p-3 rounded bg-red-500 cursor-pointer hover:bg-red-600 text-white font-medium ">AddPost</Link>
      </div>
     <List postData={postData}/>
    </div>
  );
}

export default PostPage;
