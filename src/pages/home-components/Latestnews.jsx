// import dry from "../../assets/images/dry.png";
// import { FaRegComments } from "react-icons/fa6";
// import { FaCalendarAlt } from "react-icons/fa";
// import { data } from "./data";

// const Latestnews = () => {
//   return (
//     <div className="py-10">
//       <h2 className="text-primary mb-8 text-center font-nunito font-black text-4xl">
//         Latest News
//       </h2>
//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 md:gap-10 items-center">
//         {/* Featured News */}
//         <div className="lg:col-span-2">
//           <div className="relative rounded-2xl overflow-hidden group">
//             <img
//               src={dry}
//               alt="Cannabis in jar"
//               className="w-full aspect-square"
//             />

//             <div className="absolute bg-gradient-to-t from-primary/90 to-primary/80 flex flex-col justify-end w-3/4 bottom-0 right-0 p-[0.8rem] md:p-10">
//               <h3 className="text-xl font-semibold text-white mb-2">
//                 Lorem ipsum dolor sit amet consectetur
//               </h3>
//               <p className="text-white/80 text-sm">
//                 Lorem ipsum dolor sit amet consectetur. Diam quam sodales
//                 pellentesque duis laoreet. Potenti mauris pellentesque. Lorem
//                 ipsum dolor sit amet consectetur.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* News List */}
//         <div className="lg:col-span-2 space-y-12">
//           {data.map((item) => (
//             <div
//               key={item.title}
//               className="flex flex-row gap-4 items-center sm:flex-row"
//             >
//               {/* Image - Left on Mobile */}
//               <div className="w-[100px] min-w-[100px]">
//                 <img
//                   src={item.img}
//                   alt="News thumbnail"
//                   className="w-full h-auto rounded-lg object-cover"
//                 />
//               </div>

//               {/* Text - Right on Mobile */}
//               <div className="flex-1">
//                 <div className="flex items-center gap-4 text-sm text-gray-light mb-2">
//                   <div className="flex items-center font-montserrat font-semibol md:text-sm text-[0.5rem] text-gray-custom">
//                     <FaCalendarAlt className="text-primary-custom mr-2 text-md" />
//                     {item.date}
//                   </div>

//                   <div className="flex items-center font-montserrat font-semibold text-gray-custom md:text-xs text-[0.5rem]">
//                     <FaRegComments className="text-primary-custom mr-2 text-md md:text-lg" />
//                     {item.comment}
//                   </div>
//                 </div>
//                 <h3 className="text-primary mb-1 font-nunito text-xs font-bold md:text-lg">
//                   {item.title}
//                 </h3>
//                 <p className="text-sm text-gray-custom line-clamp-2 max-w-md font-montserrat mb-2">
//                   {item.desc}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Latestnews;

import dry from "../../assets/images/dry.png";
import { FaRegComments } from "react-icons/fa6";
import { FaCalendarAlt } from "react-icons/fa";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogs } from "../../store/blogs/blogSlice";
import { IMAGE_BASE_URL } from "../../axios/axios";
import { Link } from "react-router-dom";

function stripHtml(html) {
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
}

function truncateWords(str, num) {
  if (!str) return "";
  const words = str.split(/\s+/);
  return words.length > num ? words.slice(0, num).join(" ") + "..." : str;
}

function truncateChars(str, num) {
  if (!str) return "";
  return str.length > num ? str.slice(0, num) + "..." : str;
}

const Latestnews = () => {
  const dispatch = useDispatch();
  const { blogs, loading } = useSelector((state) => state.blogs);
  const blogList = blogs?.blogs || [];

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]);

  // Featured blog: first blog, rest in list
  const featured = blogList[0];
  const rest = blogList.slice(1, 4); // Show up to 3 more

  return (
    <div className="py-10">
      <h2 className="text-primary mb-8 text-center font-nunito font-black text-4xl">
        Latest News
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 md:gap-10 items-center">
        {/* Featured News */}
        <div className="lg:col-span-2">
          {featured ? (
            <Link to={`/blogdetail/${featured._id}`} className="relative rounded-2xl overflow-hidden group block">
              <div className="w-full aspect-square relative">
                <img
                  src={`${IMAGE_BASE_URL}${featured.image}`}
                  alt={featured.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bg-gradient-to-t from-primary/90 to-primary/80 flex flex-col justify-end w-3/4 bottom-0 right-0 p-[0.8rem] md:p-10">
                <h3 className="text-xl font-semibold text-white mb-2" title={featured.title}>
                  {truncateWords(featured.title, 7)}
                </h3>
                <p className="text-white/80 text-sm">
                  {truncateChars(stripHtml(featured.description), 150)}
                </p>
              </div>
            </Link>
          ) : (
            <div className="w-full aspect-square bg-gray-200 animate-pulse" />
          )}
        </div>

        {/* News List */}
        <div className="lg:col-span-2 space-y-12">
          {loading && new Array(3).fill(0).map((_, i) => (
            <div key={i} className="flex flex-row gap-4 items-center animate-pulse">
              <div className="w-[100px] min-w-[100px] h-[80px] bg-gray-200 rounded-lg" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-1/3" />
                <div className="h-3 bg-gray-200 rounded w-2/3" />
              </div>
            </div>
          ))}
          {!loading && rest.map((item) => (
            <div
              key={item._id}
              className="flex flex-row gap-4 items-center sm:flex-row"
            >
              {/* Image - Left on Mobile */}
              <Link to={`/blogdetail/${item._id}`} className="w-[100px] min-w-[100px] h-[100px] block overflow-hidden rounded-lg relative">
                <img
                  src={`${IMAGE_BASE_URL}${item.image}`}
                  alt="News thumbnail"
                  className="w-full h-full aspect-square object-cover"
                />
              </Link>

              {/* Text - Right on Mobile */}
              <div className="flex-1">
                <div className="flex items-center gap-4 text-sm text-gray-light mb-2">
                  <div className="flex items-center font-montserrat font-semibol md:text-sm text-[0.5rem] text-gray-custom">
                    <FaCalendarAlt className="text-primary-custom mr-2 text-md" />
                    {new Date(item.createdAt).toDateString()}
                  </div>

                  <div className="flex items-center font-montserrat font-semibold text-gray-custom md:text-xs text-[0.5rem]">
                    <FaRegComments className="text-primary-custom mr-2 text-md md:text-lg" /> Comments:{" "}
                    {item.comments.length}
                  </div>
                </div>
                <Link to={`/blogdetail/${item._id}`} className="text-primary mb-1 font-nunito text-xs font-bold md:text-lg hover:underline block" title={item.title}>
                  {truncateWords(item.title, 6)}
                </Link>
                <div
                  className="text-sm text-gray-custom line-clamp-2 max-w-md font-montserrat mb-2"
                >
                  {truncateChars(stripHtml(item.description), 60)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Latestnews;