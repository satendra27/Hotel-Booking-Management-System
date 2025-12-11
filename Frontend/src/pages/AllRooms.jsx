import React, { useState } from "react";
import { facilityIcons, roomsDummyData } from "../assets/assets";
import StarRating from "../Components/StarRating";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const AllRooms = () => {

  const [searchParams,setSearchParams] = useSearchParams();
  const {rooms,navigate,currency} = useAppContext();

  const [openFilters,setOpenFilters] = useState(false)
  const [selectedFilters,setSelectedFilters] = useState({
    roomType:[],
    priceRange:[]
  })

  const [selectedSort, setSelectedSort] = useState('')

  const [selectedCity, setSelectedCity] = useState("All");
  const [maxPrice, setMaxPrice] = useState(600);
  

  // Get list of cities dynamically
  const cities = ["All", ...new Set(roomsDummyData.map((room) => room.hotel.city))];

  // Filtered rooms logic
  const filteredRooms = roomsDummyData.filter((room) => {
    const matchesCity =
      selectedCity === "All" ? true : room.hotel.city === selectedCity;
    const matchesPrice = room.pricePerNight <= maxPrice;
    return matchesCity && matchesPrice;
  });

  return (
    <div className="min-h-[70vh]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start justify-between pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32">
        <div className="flex flex-col items-start text-left">
          <h1 className="font-playfair text-4xl md:text-[40px]">Hotel Rooms</h1>
          <p className="text-sm md:text-base text-gray-500/90 mt-2 max-w-174">
            Take advantage of our limited-time offers and special packages to
            enhance your stay and create unforgettable memories.
          </p>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="px-4 md:px-16 lg:px-24 xl:px-32 mt-10 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* City Filter */}
        <div className="flex items-center gap-3">
          <label htmlFor="city" className="font-medium text-gray-700">
            City:
          </label>
          <select
            id="city"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white"
          >
            {cities.map((city, index) => (
              <option key={index} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range Filter */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <label htmlFor="price" className="font-medium text-gray-700">
            Max Price: <span className="font-semibold">${maxPrice}</span>
          </label>
          <input
            type="range"
            id="price"
            min="100"
            max="600"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full md:w-48 accent-orange-500 cursor-pointer"
          />
        </div>
      </div>

      {/* ROOMS LIST */}
      <div className="px-4 md:px-16 lg:px-24 xl:px-32">
        {filteredRooms.length > 0 ? (
  filteredRooms.map((room) => (
    <div
      key={room._id}
      className="flex flex-col md:flex-row items-start py-10 gap-6 border-b border-gray-300 last:border-0"
    >
      {/* Image */}
      <img
        onClick={() => {
          navigate(`/rooms/${room._id}`);
          scrollTo(0, 0);
        }}
        src={room.images[0]}
        alt={room.hotel.name}
        className="max-h-65 md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer"
      />

      {/* Info */}
      <div className="md:w-1/2 flex flex-col gap-2">
        <p className="text-gray-500">{room.hotel.city}</p>
        <h2
          onClick={() => {
            navigate(`/rooms/${room._id}`);
            scrollTo(0, 0);
          }}
          className="text-gray-800 text-3xl font-playfair cursor-pointer"
        >
          {room.hotel.name}
        </h2>
        <div className="flex items-center">
          <StarRating />
          <p className="ml-2">200+ reviews</p>
        </div>
        <p className="text-gray-600">{room.hotel.address}</p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-3 mt-3 mb-6">
          {room.amenities.map((amenity, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70"
            >
              <img
                src={facilityIcons[amenity]}
                alt={amenity}
                className="w-5 h-5"
              />
              <span className="text-sm">{amenity}</span>
            </div>
          ))}
        </div>

        <p className="text-xl font-medium text-gray-700">
          ${room.pricePerNight} / night
        </p>
      </div>
    </div>
  ))
) : (
  <p className="text-gray-500 py-16 text-center text-lg">
    No rooms found matching your filters.
  </p>
)}

      </div>
    </div>
  );
};

export default AllRooms;
