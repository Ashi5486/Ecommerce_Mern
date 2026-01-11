import React from 'react'
import { AiFillStar } from 'react-icons/ai'
import { FaShoppingCart } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/productSlice'

const ProductCard = ({
  id,               // ✅ REQUIRED
  image,
  title = 'Product',
  price,
  originalPrice,
  rating,
  reviews,
  category,
  brand,
}) => {
  const dispatch = useDispatch()

  const discount =
    originalPrice && price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id,
        image,
        title,
        price,
        originalPrice,
        category,
        brand,
      })
    )
  }

  return (
    <div className="bg-white border rounded-lg shadow-sm hover:shadow-md transition p-4 flex flex-col">
      
      {/* Image */}
      <div className="h-44 flex items-center justify-center mb-4">
        <img
          src={image}
          alt={title}
          className="max-h-full object-contain"
        />
      </div>

      {/* Title */}
      <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">
        {title}
      </h3>

      {/* Rating */}
      {rating != null && reviews != null && (
        <div className="flex items-center gap-1 mb-2">
          <span className="flex items-center text-sm bg-green-600 text-white px-2 py-0.5 rounded">
            {rating}
            <AiFillStar className="ml-1 text-xs" />
          </span>
          <span className="text-xs text-gray-500">({reviews})</span>
        </div>
      )}

      {/* Price */}
      <div className="mb-3 flex items-center gap-2">
        <span className="text-lg font-semibold text-gray-900">₹{price}</span>
        {originalPrice && originalPrice > price && (
          <>
            <span className="text-sm text-gray-500 line-through">₹{originalPrice}</span>
            <span className="text-sm text-red-600 font-medium">
              {discount}% off
            </span>
          </>
        )}
      </div>

      {/* Add to Cart */}
      <button
        onClick={handleAddToCart}
        className="mt-auto bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-md flex items-center justify-center gap-2"
      >
        <FaShoppingCart />
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
