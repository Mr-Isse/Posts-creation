import React from 'react';
import PostForm from '../_components/PostForm';

const PostDetail = async ({params}) => {
  const {id}= await params;
  const Posts=await fetch(`http://localhost:3000/api/post/${id}`);
  const PostData=await Posts.json();

  return (
    <div>
      <PostForm PostInfo={PostData}/>
    </div>
  );
}

export default PostDetail;
