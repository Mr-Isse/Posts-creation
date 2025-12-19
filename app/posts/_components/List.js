"use client";

import Link from 'next/link';
import React from 'react';
import DeleteButton from './DeleteButton';

const List = ({postData}) => {
  return (
    <div>
       <table className=" w-full border-collapse border border-slate-400 my-3 ">
        <thead>
          <tr>
            <th className=" border border-slate-300 p-2 ">ID</th>
            <th className=" border border-slate-300 p-2 ">Title</th>
            <th className=" border border-slate-300 p-2 ">Body</th>
            <th className=" border border-slate-300 p-2 ">Actions</th>
          </tr>
        </thead>
        <tbody>
          {postData.map((post) => (
            <tr key={post.id}>
              <td className=" border border-slate-300 p-2 text-center ">{post.id}</td>
              <td className=" border border-slate-300 p-2 ">{post.title}</td>
              <td className=" border border-slate-300 p-2 ">{post.body}</td>
              <td className=" border border-slate-300 p-2 text-center flex items-center">
                <Link href={`/posts/${post.id}`} className="p-3 m-2 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer">Edit</Link>
                <DeleteButton id={post.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default List;
