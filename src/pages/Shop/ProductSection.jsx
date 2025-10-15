"use client"

import { useState, useEffect } from "react"
import { Filter, X } from 'lucide-react'
import ProductCard from "./ProductCard"
import TopSaleProduct from "./TopSaleProduct"
import demy from "../../assets/images/demo-product.png";
import leaf from "../../assets/images/Icon-logo.png";
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "../../store/productsSlice"
import { fetchCategories } from "../../store/categoriesSlice"



const ProductSection = () => {
  const [priceRange, setPriceRange] = useState(50)
  const [selectedCategories, setSelectedCategories] = useState([])
  const user = useSelector((state) => state.auth)
  const [selectedTHC, setSelectedTHC] = useState([])
  const [selectedCBD, setSelectedCBD] = useState([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  // const [product, setProduct] = useState([])
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch();

  const {products} = useSelector((state)=>state.products)
  const {categories} = useSelector((state) => state.categories);

  useEffect(() => {
     if(!products.length) dispatch(fetchProducts())
     if(!categories.length) dispatch(fetchCategories())
   },[])
       
   const featured = categories.find((category) => category.title === "Featured");
   const topSelling = categories.find((category) => category.title === "Top Selling");
   const popularProducts = products.filter((product) => product.category === featured?._id);

  const FilterContent = ({ isMobile = false }) => (
    <>
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <img src={leaf} alt="Icon" className="w-6 h-6 mr-2" /> Search by Products
        </h3>
        <div className="relative flex items-center border border-gray-300 rounded-full overflow-hidden">
          <input
            type="text"
            placeholder="Search..."
            className="px-4 py-2 w-full focus:outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="bg-secondary hover:bg-secondary-light text-primary rounded-full px-6 py-2 font-semibold">Search</button>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-lg text-primary font-semibold mb-4 flex items-center">
          <img src={leaf} alt="Icon" className="w-5 h-5 mr-2" /> Product Categories
        </h3>
        <div className="space-y-2 text-primary">
          {["Caryophellene", "Humulene", "Myrcene"].map((category) => (
            <div key={category} className="flex items-center">
              <input
                type="radio"
                id={`${category}-${isMobile ? 'mobile' : 'desktop'}`}
                name="category"
                value={category}
                checked={selectedCategories === category}
                onChange={() => setSelectedCategories(category)}
                className="mr-2 accent-green-700 focus:accent-green-900"
              />
              <label htmlFor={`${category}-${isMobile ? 'mobile' : 'desktop'}`}>{category}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-lg text-primary font-semibold mb-4 flex items-center">
          <img src={leaf} alt="Icon" className="w-5 h-5 mr-2" /> Filter by Price
        </h3>

        <input
          type="range"
          min="4"
          max="1020"
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="w-full accent-green-700"
        />
        <div className="flex justify-between text-sm mb-2">
          <span>$4</span>
          <span>${priceRange}</span>
          <span>$1020</span>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="flex items-center text-primary gap-2 text-lg font-medium mb-4">
          <img src={leaf} alt="Icon" className="w-5 h-5" /> THC
        </h3>
        <div className="space-y-2 text-primary">
          {["0% - 10%", "10% - 20%", "20% - 40%", "40% - 60%"].map((range) => (
            <label key={range} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="THC"
                value={range}
                checked={selectedTHC === range}
                onChange={() => setSelectedTHC(range)}
                className="accent-green-700 focus:accent-green-900"
              />
              <span>{range}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="flex items-center gap-2 text-lg text-primary font-medium mb-4">
          <img src={leaf} alt="Icon" className="w-5 h-5" /> CBD
        </h3>
        <div className="space-y-2 text-primary">
          {["0% - 10%", "10% - 20%", "20% - 40%", "40% - 60%"].map((range) => (
            <label key={range} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="CBD"
                value={range}
                checked={selectedCBD === range}
                onChange={() => setSelectedCBD(range)}
                className="accent-green-700 focus:accent-green-900"
              />
              <span>{range}</span>
            </label>
          ))}
        </div>
      </div>
    </>
  )

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Mobile Filter Button */}
      <div className="mobile-filter-button flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Products</h2>
        <button
          className="flex items-center gap-2 bg-secondary text-primary px-4 py-2 rounded-full"
          onClick={() => setIsFilterOpen(true)}
        >
          <Filter size={18} />
          <span>Filters</span>
        </button>
      </div>

      {/* Mobile Filter Popup */}
      {isFilterOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 block lg:hidden"
            onClick={() => setIsFilterOpen(false)}
          />
          <div className="fixed right-0 top-0 h-full w-4/5 bg-white z-50 overflow-y-auto block lg:hidden">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Filters</h2>
                <button className="text-gray-500" onClick={() => setIsFilterOpen(false)}>
                  <X size={24} />
                </button>
              </div>
              <FilterContent isMobile={true} />
              <div className="mt-6">
                <button
                  className="w-full bg-secondary text-primary rounded-full py-2 font-semibold"
                  onClick={() => setIsFilterOpen(false)}
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Shop & Filters Section */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Products Section */}
        <div className="w-full lg:w-3/4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id + product.name} product={product} />
            ))}
          </div>
        </div>

        {/* Desktop Filters */}
        <div className="hidden lg:block lg:w-1/4">
          <FilterContent isMobile={false} />
        </div>
      </div>

      {/* Top Sales Products - Full Width Below */}
      <div className="w-full mt-12">
        <h2 className="text-2xl font-bold mb-6">Top Sales Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {popularProducts.slice(0, 4).map((product) => (
            <TopSaleProduct key={product.id + "-top"} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductSection
