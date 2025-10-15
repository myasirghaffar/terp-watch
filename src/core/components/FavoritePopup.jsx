import { useEffect, useState } from "react";
import { X, ArrowRight } from "lucide-react";
import demy from "../../assets/images/demo-product.png";
import { useDispatch, useSelector } from "react-redux";
import { getWishlist } from "../../store/favoriteSlice";
import { useNavigate } from "react-router-dom";
import { demoproduct } from "../../assets/images/images";

const FavoritePopup = ({ isOpen, onClose }) => {
  const { favoriteItems, loading, error } = useSelector((state) => state.favorite); 

  const dispatch = useDispatch()

  useEffect(() => {
    if(!isOpen) return
    if(!favoriteItems?.length) dispatch(getWishlist())
  }, [isOpen]);

  const navigate = useNavigate()

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-[400px] bg-white z-50 shadow-xl">
        <div className="p-6 h-screen" style={{
          overflowY:'scroll'
        }}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Favorites</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>

          {loading && <p className="text-center text-gray-500">Loading...</p>}

          <div className="space-y-4">
            {favoriteItems?.length > 0 ? (
              favoriteItems.filter(el=>el._id).map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={item.images?.length ? `https://twb.workbrink.com${item.images[0]}` : demy}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = demoproduct
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-primary">{item.title}</h3>
                  </div>

                  <button onClick={()=>{
                    onClose()
                    navigate(`/shop/${item._id}`)
                  }} className="text-gray-500 hover:text-gray-700">
                    View 
                  </button>
                </div>
              ))
            ) : (
              !loading && !error && (
                <div className="text-center py-8">
                  <p className="text-gray-500">Your favorites list is empty</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default FavoritePopup;
