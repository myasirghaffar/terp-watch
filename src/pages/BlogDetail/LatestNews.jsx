"use client"

import { useEffect } from "react"
import { FaCalendarAlt } from "react-icons/fa"
import { FaRegComments } from "react-icons/fa6"
import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { IMAGE_BASE_URL } from "../../axios/axios"
import { fetchBlogs } from "../../store/blogs/blogSlice"

const LatestNews = () => {
  const dispatch = useDispatch()
  const { blogs, currentPage, error } = useSelector((state) => state.blogs)
  const postsPerPage = 4

  useEffect(() => {
    dispatch(fetchBlogs())
  }, [])

  // Function to strip HTML tags and truncate text
  const formatDescription = (htmlDescription) => {
    // Create a temporary div to parse HTML
    const tempDiv = document.createElement("div")
    tempDiv.innerHTML = htmlDescription || ""

    // Get text content without HTML tags
    const textContent = tempDiv.textContent || tempDiv.innerText || ""

    // Truncate to approximately two lines (around 120 characters)
    const truncated = textContent.length > 120 ? textContent.substring(0, 120) + "..." : textContent

    return truncated
  }

  const totalPages = Math.ceil(blogs?.blogs?.length / postsPerPage)
  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = (blogs && blogs?.blogs?.slice(indexOfFirstPost, indexOfLastPost)) || []

  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 1024 }, items: 3 },
    desktop: { breakpoint: { max: 1024, min: 768 }, items: 2 },
    tablet: { breakpoint: { max: 768, min: 480 }, items: 1 },
    mobile: { breakpoint: { max: 480, min: 0 }, items: 1 },
  }

  return (
    <div className="flex flex-col items-center justify-center">
      <h2 className="text-primary text-3xl font-bold mb-8 text-center">Latest News</h2>

      {/* Carousel for medium and larger screens */}
      <div className="hidden sm:flex justify-center w-full">
        <div className="max-w-6xl w-full">
          <Carousel
            responsive={responsive}
            infinite
            autoPlay={true}
            autoPlaySpeed={2000}
            arrows={false}
            showDots={true}
            containerClass="relative pb-10"
            dotListClass="absolute bottom-[-20px]"
          >
            {currentPosts.map((post) => (
              <div key={post._id} className="w-full flex flex-col items-center">
                <Link to={`/blogdetail/${post._id}`}>
                  <img
                    src={`${IMAGE_BASE_URL}${post.image}`}
                    alt={post.title || "Blog post image"}
                    className="w-[300px] md:w-[340px] h-[15rem] object-cover rounded-[1.25rem] shadow-md cursor-pointer hover:opacity-90 transition-opacity"
                  />
                </Link>
                <div className="w-[300px] md:w-[340px] p-4 text-black">
                  <div className="flex items-center text-sm text-gray-500 mb-2 space-x-2">
                    <span className="text-primary-custom font-montserrat font-semibold text-sm flex items-center">
                      <FaCalendarAlt className="mr-1" />
                      <div className="text-gray-custom">{new Date(post.createdAt).toDateString()}</div>
                    </span>
                    <span className="text-primary-custom font-montserrat font-semibold text-sm flex items-center">
                      Comments
                      <FaRegComments className="ml-2 mr-1 text-lg" />
                      <div className="text-gray-custom">{post.comments.length}</div>
                    </span>
                  </div>
                  <Link to={`/blogdetail/${post._id}`}>
                    <h3 className="text-primary mb-4 font-nunito font-bold text-xl leading-[27px] hover:underline cursor-pointer">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-gray-custom font-montserrat font-normal text-base leading-6 line-clamp-2 mb-3">
                    {formatDescription(post.description)}
                  </p>
                  <Link
                    to={`/blogdetail/${post._id}`}
                    className="text-primary font-semibold hover:underline inline-block mt-2"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>

      {/* Vertically stacked news cards for small screens */}
      <div className="block sm:hidden w-full flex flex-col items-center">
        {currentPosts.map((post) => (
          <div key={post._id} className="w-full flex flex-col items-center mb-6">
            <Link to={`/blogdetail/${post._id}`}>
              <img
                src={`${IMAGE_BASE_URL}${post.image}`}
                alt={post.title || "Blog post image"}
                className="w-[300px] md:w-[340px] h-[15rem] object-cover rounded-[1.25rem] shadow-md cursor-pointer hover:opacity-90 transition-opacity"
              />
            </Link>
            <div className="w-[300px] md:w-[340px] p-4 text-black">
              <div className="flex items-center text-sm text-gray-500 mb-2 space-x-2">
                <span className="text-primary-custom font-montserrat font-semibold text-sm flex items-center">
                  <FaCalendarAlt className="mr-1" />
                  <div className="text-gray-custom">{new Date(post.createdAt).toDateString()}</div>
                </span>
                <span className="text-primary-custom font-montserrat font-semibold text-sm flex items-center">
                  <FaRegComments className="mr-1 text-lg" />
                  <div className="text-gray-custom">{post.comments.length}</div>
                </span>
              </div>
              <Link to={`/blogdetail/${post._id}`}>
                <h3 className="text-primary mb-4 font-nunito font-bold text-xl leading-[27px] hover:underline cursor-pointer">
                  {post.title}
                </h3>
              </Link>
              <p className="text-gray-custom font-montserrat font-normal text-base leading-6 line-clamp-2 mb-3">
                {formatDescription(post.description)}
              </p>
              <Link
                to={`/blogdetail/${post._id}`}
                className="text-primary font-semibold hover:underline inline-block mt-2"
              >
                Read More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LatestNews

