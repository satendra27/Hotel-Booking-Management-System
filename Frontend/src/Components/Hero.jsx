import React from "react";
import heroImage from "../assets/heroImage.png"; // adjust path as needed
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div
      className="flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-no-repeat bg-cover bg-center h-screen"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <p className="bg-[#49B9FF]/50 px-3.5 py-1 rounded-full mt-20">
        The Ultimate Hotel Experience
      </p>

      <h1 className="font-playfair text-2xl md:text-5xl md:text-[56px] md:leading-14 font-bold md:font-extrabold max-w-xl mt-4">
        Discover Your Perfect Gateway Destination
      </h1>

      <p className="max-w-130 mt-2 text-sm md:text-base">
        Unparalleled luxury and comfort await at the world's most exclusive
        hotels and resorts. Start your journey today.
      </p>

      <form className="bg-white text-gray-500 rounded-lg px-6 py-4 mt-8 flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto">
        {/* Destination Input */}
        <div>
          <div className="flex items-center gap-2">
            <img
              alt=""
              className="h-4"
              src={assets.calenderIcon}
            />
            <label htmlFor="destinationInput">Destination</label>
          </div>
          <input
            list="destinations"
            id="destinationInput"
            className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            placeholder="Type here"
            required
            type="text"
          />
          <datalist id="destinations">
            <option value="Dubai" />
            <option value="Singapore" />
            <option value="New York" />
            <option value="London" />
          </datalist>
        </div>

        {/* Check-in Input */}
        <div>
          <div className="flex items-center gap-2">
            <img
              alt=""
              className="h-4"
              src={assets.calenderIcon}
            />
            <label htmlFor="checkIn">Check in</label>
          </div>
          <input
            id="checkIn"
            className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            type="date"
          />
        </div>

        {/* Check-out Input */}
        <div>
          <div className="flex items-center gap-2">
            <img
              alt=""
              className="h-4"
              src={assets.calenderIcon}
            />
            <label htmlFor="checkOut">Check out</label>
          </div>
          <input
            id="checkOut"
            className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            type="date"
          />
        </div>

        {/* Guests Input */}
        <div className="flex md:flex-col max-md:gap-2 max-md:items-center">
          <label htmlFor="guests">Guests</label>
          <input
            min="1"
            max="4"
            id="guests"
            className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none max-w-16"
            placeholder="0"
            type="number"
          />
        </div>

        {/* Search Button */}
        <button className="flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1">
          <img
            alt="searchIcon"
            className="h-7"
            src={assets.searchIcon}
          />
          <span>Search</span>
        </button>
      </form>
    </div>
  );
};

export default Hero;
