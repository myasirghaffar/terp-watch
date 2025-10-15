import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useState } from "react";

const BASE_URL = "https://twb.workbrink.com";

const ProductImageCarousel = ({ images }) => {
    const [selectedImage, setSelectedImage] = useState(0)

    if (!images || images.length === 0) {
        return <p>No images available</p>;
    }

    return (
        <div className="lg:w-1/2">
            <div className="mb-4">
                <img

                    src={`${BASE_URL}${images[selectedImage]}`}
                    alt={'thumbnail'}
                    className="w-full h-auto object-cover rounded-lg"
                />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className={`cursor-pointer border-2 rounded-lg ${selectedImage === index ? "border-primary" : "border-transparent"}`}
                        onClick={() => setSelectedImage(index)}
                    >
                        <img
                            src={`${BASE_URL}${image}`}
                            alt={`thumbnail ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-lg"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductImageCarousel;
