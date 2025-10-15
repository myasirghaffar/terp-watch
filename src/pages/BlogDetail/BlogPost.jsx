import React from "react";
import AuthorBio from "./AuthorBio";
import CommentList from "./CommentList";
import CommentForm from "./CommentForm";

function BlogPost({ post }) {
  return (
    <div className="overflow-hidden ">
      <div className="">
        {post?.createdBy && <AuthorBio author={post?.createdBy} />}
        <CommentList comments={post?.comments} />
        <CommentForm />
      </div>
    </div>
  );
}

export default BlogPost;
