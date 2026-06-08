import { useState } from "react";
import { Star, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const listings = [
  { id: 1, name: "Allen Avn Billboard", price: "250,000 P/W", rating: 4, reviews: 131, images: ["/images/mini-billboard.png", "/images/mini-billboard.png", "/images/mini-billboard.png"] },
  { id: 2, name: "Ikoyi Billboard", price: "250,000 P/W", rating: 4, reviews: 131, images: ["/images/mini-billboard.png", "/images/mini-billboard.png", "/images/mini-billboard.png"] },
  { id: 3, name: "Ikotun Billboard", price: "250,000 P/W", rating: 4, reviews: 131, images: ["/images/mini-billboard.png", "/images/mini-billboard.png", "/images/mini-billboard.png"] },
  { id: 4, name: "Lekki LED Billboard", price: "250,000 P/W", rating: 4, reviews: 131, images: ["/images/mini-billboard.png", "/images/mini-billboard.png", "/images/mini-billboard.png"] },
  { id: 5, name: "Opebi Billboard", price: "250,000 P/W", rating: 4, reviews: 131, images: ["/images/mini-billboard.png", "/images/mini-billboard.png", "/images/mini-billboard.png"] },
  { id: 6, name: "Allen Avn Billboard", price: "250,000 P/W", rating: 4, reviews: 131, images: ["/images/mini-billboard.png", "/images/mini-billboard.png", "/images/mini-billboard.png"] },
  { id: 7, name: "Allen Avn Billboard", price: "250,000 P/W", rating: 4, reviews: 131, images: ["/images/mini-billboard.png", "/images/mini-billboard.png", "/images/mini-billboard.png"] },
  { id: 8, name: "Allen Avn Billboard", price: "250,000 P/W", rating: 4, reviews: 131, images: ["/images/mini-billboard.png", "/images/mini-billboard.png", "/images/mini-billboard.png"] },
];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        className={`w-3.5 h-3.5 ${star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-300"}`}
      />
    ))}
  </div>
);

const ListingCard = ({ listing }) => {
  const [currentImg, setCurrentImg] = useState(0);
  const [saved, setSaved] = useState(true);

  const prev = () => setCurrentImg((i) => (i === 0 ? listing.images.length - 1 : i - 1));
  const next = () => setCurrentImg((i) => (i === listing.images.length - 1 ? 0 : i + 1));

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Image Carousel */}
      <div className="relative">
        <img
          src={listing.images[currentImg]}
          alt={listing.name}
          className="w-full h-44 object-cover"
        />
        {/* Prev Button */}
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full w-6 h-6 flex items-center justify-center shadow text-gray-600 hover:bg-gray-100 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        {/* Next Button */}
        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full cursor-pointer w-6 h-6 flex items-center justify-center shadow text-gray-600 hover:bg-gray-100"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Card Info */}
      <div className="p-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">{listing.name}</h3>
            <p className="text-sm font-bold text-gray-900 mt-0.5">{listing.price}</p>
          </div>
          {/* Heart */}
          <button onClick={() => setSaved(!saved)} className="mt-1">
            <Heart
              className={`w-5 h-5 ${saved ? "text-red-500 fill-red-500" : "text-gray-300 fill-none"}`}
            />
          </button>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1">
          <StarRating rating={listing.rating} />
          <span className="text-xs text-gray-400">({listing.reviews})</span>
        </div>

        {/* Button */}
        <Link to="/details" className="mt-5 w-full border border-orange-400 items-center text-orange-400 text-xs font-medium py-1.5 px-1.5 rounded-lg hover:bg-orange-50 cursor-pointer transition-colors">
          View Details
        </Link>
      </div>
    </div>
  );
};

export const SavedListings = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-900">Saved Listings</h1>
        <button className="text-sm text-gray-500 hover:text-gray-700">View All</button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
};