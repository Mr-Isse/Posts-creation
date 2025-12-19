"use client"

import { useRouter } from 'next/navigation';
import React from 'react';

const DeleteButton = ({id}) => {
const router=useRouter();
    const HandleSubmit=async()=>{
        if(!confirm("Are you sure you want to delete this post?"))return;


        let response;
        response= await fetch(`http://localhost:3000/api/post/${id}`, {
            method: 'DELETE',

        });
        if(response.ok){
            alert("Post Deleted successfully!");
            router.push('/posts');
            router.refresh();
        }
        else{
            alert("Failed to delete post.");
        }
    }
  return (
    <div>
       <button 
       onClick={HandleSubmit}
       className="p-3 bg-red-500 text-white rounded hover:bg-red-600 ml-3 cursor-pointer">Delete</button>
    </div>
  );
}

export default DeleteButton;
