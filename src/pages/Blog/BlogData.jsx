import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IMAGE_BASE_URL } from "../../axios/axios";
import { fetchBlogs, setPage } from "../../store/blogs/blogSlice";
import BlogCard from "./BlogCard";
import BlogSkeleton from "./BlogSkeleton";
import Pagination from "./Pagination";

function BlogData() {
  const dispatch = useDispatch();
  const { blogs, currentPage, error, loading } = useSelector(
    (state) => state.blogs
  );
  const postsPerPage = 6;

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]); // Ensure blogs are fetched on mount

  const blogList = blogs?.blogs || []; // Ensure it's an array
  const totalPages = Math.ceil(blogList.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = blogList.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <div className="min-h-screen bg-white px-8 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto py-16">
        <div className="text-center mb-12">
          <h2 className="text-primary sm:text-4xl mb-4 font-nunito font-extrabold text-2xl md:text-3xl leading-11">
            Our Latest Blogs
          </h2>
          <p className="font-montserrat font-normal text-base leading-6 text-gray-custom max-w-2xl mx-auto">
            Stay updated with our latest blog posts covering various topics in
            technology and development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading && new Array(6).fill("").map((_, i) => <BlogSkeleton key={i} />)}
          {currentPosts.length > 0 ? (
            currentPosts.map((post) => (
              <BlogCard
                key={post._id}
                link={post._id}
                image={`${IMAGE_BASE_URL}${post.image}`}
                date={new Date(post.createdAt).toDateString()}
                comments={post.comments.length}
                title={post.title}
                description={post.description}
              />
            ))
          ) : (
            <p className="text-center col-span-3 text-gray-600">No posts available.</p>
          )}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => dispatch(setPage(page))}
          />
        </div>
      )}
    </div>
  );
}

export default BlogData;
