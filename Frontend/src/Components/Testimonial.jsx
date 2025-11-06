import React from 'react'
import Title from './Title'
import { testimonials } from '../assets/assets'
import StarRating from './StarRating'

const Testimonial = () => {
  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 pt-20 pb-30'>
        <Title title="What Our Guests Say" subTitle="Discover why discerning travelers consistently choose QuickStay for their exclusive and luxurious accommodations around the world" />
        <div className="flex flex-wrap items-center gap-6 mt-20">
      {testimonials.map((reviews) => (
        <div
          key={reviews.id}
          className="bg-white p-6 rounded-xl shadow max-w-sm flex-1 min-w-[300px]"
        >
          {/* Profile Section */}
          <div className="flex items-center gap-3">
            <img
              src={reviews.image}
              alt={reviews.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-playfair text-xl">{reviews.name}</p>
              {reviews.address && (
                <p className="text-gray-500 text-sm">{reviews.address}</p>
              )}
            </div>
          </div>

          {/* Star Rating */}
          <div className="mt-4 flex">
            <StarRating rating={reviews.rating}/>
          </div>

          {/* Testimonial Text */}
          <p className="text-gray-500 mt-4">{reviews.review}</p>
        </div>
      ))}
    </div>
    </div>
  )
}

export default Testimonial