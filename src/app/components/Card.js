"use client";
import { useState } from "react";
import useWishlist from "../hooks/useWishlist";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Card = ({ experience }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(experience.id);
  const [currentImg, setCurrentImg] = useState(0);

  const images = experience.images && experience.images.length > 0 ? experience.images : [experience.image];

  const nextImg = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImg((prev) => (prev + 1) % images.length);
  };

  const prevImg = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImg((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col cursor-pointer group w-full border border-gray-100 hover:-translate-y-2 h-full">
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "4/3" }}>
        
        {/* Images Slider */}
        <div className="w-full h-full flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${currentImg * 100}%)` }}>
          {images.map((img, idx) => (
            <img key={idx} src={img} alt={experience.title} className="w-full h-full object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-700" />
          ))}
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button 
              onClick={prevImg}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 backdrop-blur-sm text-gray-800 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:scale-110 shadow-md"
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              onClick={nextImg}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 backdrop-blur-sm text-gray-800 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:scale-110 shadow-md"
            >
              <ChevronRight size={18} />
            </button>
            
            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {images.map((_, idx) => (
                <span key={idx} className={`block w-1.5 h-1.5 rounded-full transition-colors ${idx === currentImg ? 'bg-white' : 'bg-white/50'}`}></span>
              ))}
            </div>
          </>
        )}

        {/* Badge */}
        {experience.badge && (
          <span className={`absolute top-3 left-3 text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-sm backdrop-blur-md ${experience.badge === "Best Seller" ? "bg-[#e58a00]/90" : "bg-blue-600/90"}`}>
            {experience.badge}
          </span>
        )}

        {/* Wishlist Button */}
        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(experience); }} className="absolute top-3 right-3 bg-white/80 backdrop-blur-md rounded-full p-2 shadow-sm hover:scale-110 transition-transform duration-200">
          {wishlisted ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ef4444" className="w-5 h-5"><path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" /></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-800"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
          )}
        </button>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="text-[12px] text-gray-500 mb-1 font-medium">{experience.location && <span>{experience.location} • </span>}{experience.duration && <span>{experience.duration}</span>}</div>
        <h2 className="text-[16px] font-bold text-gray-900 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">{experience.title}</h2>
        
        <div className="flex items-center gap-1.5 mt-2">
          <div className="flex text-[#00aa6c]">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5"><path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" /></svg>
            ))}
          </div>
          <span className="text-[13px] font-medium text-gray-700">{experience.rating || 4.8}</span>
          <span className="text-[13px] text-gray-500">({experience.reviewCount?.toLocaleString() || "1,200"})</span>
        </div>

        {experience.freeCancellation && <div className="text-[12px] text-gray-700 mt-2.5 font-medium"><span className="text-[#00aa6c] font-bold mr-1">✓</span>Free cancellation</div>}
        
        <div className="flex-grow"></div>
        
        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-end">
          <div className="text-left">
            <div className="text-[12px] text-gray-500 font-medium">from</div>
            <div className="flex items-center gap-2">
              {experience.oldPrice && <span className="text-sm text-gray-400 line-through">${experience.oldPrice}</span>}
              <span className="text-[20px] font-extrabold text-gray-900 leading-none">${experience.price || 83}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Card;
