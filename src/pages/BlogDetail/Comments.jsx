import BlogPost from "./BlogPost";
import { blogData } from "./commentsData";

function Comments({ blog }) {
  return <BlogPost post={blog} />;
}

export default Comments;
