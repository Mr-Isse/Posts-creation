import React from 'react';
import PostForm from '../_components/PostForm';

const NewPageInfo = async ({params}) => {
  const {id}= await params;
  const Posts=await fetch(`http://localhost:3000/api/post/${id}`);
  const PostInfo=await Posts.json();

  return (
    <div>
      <PostForm PostInfo={PostInfo}/>
    </div>
  );
}

export default NewPageInfo;
