import { FaStar, FaRegStar } from "react-icons/fa"
import { useNavigate } from "react-router-dom"
import { demoproduct } from "../../assets/images/images"
import AverageRating from "../home-components/AverageRating"

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  const renderStars = (rating) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<FaStar key={i} className="text-secondary inline-block" />)
      } else {
        stars.push(<FaRegStar key={i} className="text-secondary inline-block" />)
      }
    }
    return stars
  }

  return (
    <div className="border border-gray-200 p-4 rounded-md hover:shadow-md transition" /* cursor-pointer removed */ /* onClick={()=>{navigate(`${product?._id}`)}} */>
      <div className="mb-3">
        <img src={`https://twb.workbrink.com${product.images?.[0]}`} alt={product.name} className="w-full h-48 object-cover"
        onError={(e) => {
          e.target.onerror = null
          e.target.src = demoproduct
        }}
        />
      </div>
      <div className="mb-2 flex">
      <AverageRating ratings={product.ratings} />
      </div>
      <h3 className="font-semibold text-lg mb-1">{product.title}</h3>
      <div className="flex items-center">
        {product.oldPrice && <span className="text-gray-400 line-through mr-2">${product.oldPrice}</span>}
        <span className="text-primary font-bold">${product.price}</span>
      </div>
    </div>
  )
}

export default ProductCard
