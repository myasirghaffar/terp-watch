import React from "react";
import Comment from "./Comment";

function CommentList({ comments }) {
  return (
    <div className="mt-8">
      <h2
        className="text-2xl text-primary mb-6 font-nunito font-extrabold text-[36px] leading-[44px] tracking-[0px]
"
      >
        {comments.length} Comments
      </h2>
      <div>
        {comments.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
}

export default CommentList;
