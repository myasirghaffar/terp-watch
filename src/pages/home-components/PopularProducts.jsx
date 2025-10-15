import { FaStarHalfAlt } from "react-icons/fa";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Link } from "react-router-dom";
import { carouselProducts } from "./popularProductsData";
import { demoproduct } from "../../assets/images/images";
import AverageRating from "./AverageRating";

const PopularProducts = ({ popularProducts }) => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 1200 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 1200, min: 1024 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1024, min: 768 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 767, min: 0 },
      items: 2,
      partialVisibilityGutter: 30,
    },
  };

  return (
    <>
      {/* Popular Products Section */}
      <div className='py-4'>
        <div className='text-center mt-16'>
          <h2 className='text-primary mt-10 font-nunito font-extrabold text-4xl leading-11 text-center tracking-normal'>Popular Products</h2>
          {/* <p className='text-gray-custom max-w-lg mx-auto font-montserrat font-normal text-base'>
            Suscipit tellus mauris a diam maecenas sed enim ut sem. Turpis egestas maecenas pharetra convallis posuere.
          </p> */}
        </div>

        {/* Desktop: Always use carousel, show 4 at a time */}
        <div className='hidden md:block'>
          <Carousel
            responsive={responsive}
            arrows={true}
            swipeable
            draggable
            infinite={popularProducts.length > 4}
            autoPlay={popularProducts.length > 4}
            autoPlaySpeed={2000}
          >
            {popularProducts.map((product) => (
              <div className='px-2' key={product._id || product.id}>
                {/* <Link to={`/shop/${product._id}`} className='group relative aspect-square mx-2'> */}
                <Link to="#" className='group relative aspect-square mx-2'>
                  <img
                    src={`https://twb.workbrink.com${product?.images?.[0]}`}
                    alt={product.name || product.title || `Image of ${product.category || "a product"}`}
                    className='h-44 w-48 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105'
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = demoproduct
                    }}
                  />
                  <div className='text-center flex flex-col items-center py-2 w-full'>
                    <h3 className='text-primary md:text-base font-nunito font-bold text-xl leading-7 tracking-normal sm:mr-16 mr-1'>
                      {product.name || product.title}
                    </h3>
                    <div className='mb-2 sm:mr-16 mr-1'>
                      <AverageRating ratings={product.ratings} />
                    </div>
                  </div>
                  
                </Link>
              </div>
            ))}
          </Carousel>
        </div>

        {/* Popular Products (Carousel for small screens) */}
        <div className='md:hidden'>
          <Carousel
            responsive={responsive}
            arrows={true}
            swipeable
            draggable
            autoPlay={window.innerWidth >= 768 && popularProducts.length > 3}
            infinite={popularProducts.length > 3}
            autoPlaySpeed={2000}
          >
            {popularProducts.slice(0, Math.max(4, popularProducts.length)).map((product) => (
              <div key={product._id || product.id} className='bg-white rounded-lg mx-2'>
                <div className='relative mb-4 border rounded-xl p-1'>
                  {/* <Link to={`/shop/${product._id}`}> */}
                  <Link to="#">
                    <img
                      src={`https://twb.workbrink.com${product?.images?.[0]}`}
                      alt={product.name || product.title || `Small preview of ${product.category || "a product"}`}
                      className='w-full h-56 object-cover rounded-lg'
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = demoproduct
                      }}
                    />
                  </Link>
                </div>
                <div className='flex items-center justify-center mb-2 w-full'>
                  <div className='inline-flex'>
                    <AverageRating ratings={product.ratings} />
                  </div>
                </div>
                <h3 className='text-primary mb-2 font-nunito font-bold text-xl leading-7 tracking-normal'>{product.name || product.title}</h3>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </>
  );
};

export default PopularProducts;
