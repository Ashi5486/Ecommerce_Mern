import React, { useEffect, useState } from 'react'

const FilterSidebar = ({ allProducts, onFilterChange }) => {
  const categories = ['All', ...new Set(allProducts.map(p => p.category))]
  const brands = [...new Set(allProducts.map(p => p.brand))]

  // ✅ real min & max from product data
  const prices = allProducts.map(p => p.price)
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedBrands, setSelectedBrands] = useState([])
  const [priceRange, setPriceRange] = useState([minPrice, maxPrice])

  // 🔁 keep slider synced when data changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPriceRange([minPrice, maxPrice])
  }, [minPrice, maxPrice])

  // 🔁 send filters to parent (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      onFilterChange({
        search,
        category,
        brands: selectedBrands,
        priceRange
      })
    }, 300)

    return () => clearTimeout(timer)
  }, [search, category, selectedBrands, priceRange, onFilterChange])

  const handleBrandChange = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    )
  }

  // ✅ min slider handler
  const handleMinPriceChange = (e) => {
    const value = Math.min(Number(e.target.value), priceRange[1] - 100)
    setPriceRange([value, priceRange[1]])
  }

  // ✅ max slider handler
  const handleMaxPriceChange = (e) => {
    const value = Math.max(Number(e.target.value), priceRange[0] + 100)
    setPriceRange([priceRange[0], value])
  }

  const resetFilters = () => {
    setSearch('')
    setCategory('All')
    setSelectedBrands([])
    setPriceRange([minPrice, maxPrice])
  }

  return (
    <div className="bg-gray-100 mt-10 p-5 rounded-md h-max hidden md:block w-64 shadow-md">

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-white p-2 rounded-md border w-full"
      />

      {/* Category */}
      <h2 className="mt-6 font-semibold">Category</h2>
      {categories.map(item => (
        <label key={item} className="flex gap-2 mt-2">
          <input
            type="radio"
            checked={category === item}
            onChange={() => setCategory(item)}
          />
          {item}
        </label>
      ))}

      {/* Brands */}
      <h2 className="mt-6 font-semibold">Brands</h2>
      {brands.map(item => (
        <label key={item} className="flex gap-2 mt-2">
          <input
            type="checkbox"
            checked={selectedBrands.includes(item)}
            onChange={() => handleBrandChange(item)}
          />
          {item}
        </label>
      ))}

      {/* 🎚 Dual Range Price Slider */}
      <h2 className="mt-6 font-semibold">Price</h2>

      <div className="flex justify-between text-sm mb-2">
        <span>₹{priceRange[0]}</span>
        <span>₹{priceRange[1]}</span>
      </div>

      <div className="relative">
        {/* Min slider */}
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={priceRange[0]}
          onChange={handleMinPriceChange}
          className="w-full absolute pointer-events-auto mt-5"
        />

        {/* Max slider */}
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={priceRange[1]}
          onChange={handleMaxPriceChange}
          className="w-full pointer-events-auto"
        />
      </div>

      {/* Reset */}
      <button
        onClick={resetFilters}
        className="mt-6 w-full bg-black text-white py-2 rounded"
      >
        Clear Filters
      </button>
    </div>
  )
}

export default FilterSidebar
