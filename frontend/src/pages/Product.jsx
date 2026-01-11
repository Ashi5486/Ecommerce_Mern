import React, { useState, useMemo } from 'react'
import FilterSidebar from '../components/FilterSidebar'
import ProductCard from '../ui/ProductCard'
import productsData from '../data/productData'

const Product = () => {
  const [filteredProducts, setFilteredProducts] = useState(productsData)
  const [sort, setSort] = useState('relevance')

  // ✅ Handler for filters from sidebar
  const handleFilterChange = ({ search, category, brands, priceRange }) => {
    let filtered = [...productsData] 

    if (search) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category === category)
    }

    if (brands?.length) {
      filtered = filtered.filter(p => brands.includes(p.brand))
    }

    if (priceRange) {
      filtered = filtered.filter(
        p => p.price >= priceRange[0] && p.price <= priceRange[1]
      )
    }

    setFilteredProducts(filtered)
  }

  // ✅ Sorted products
  const sortedProducts = useMemo(() => {
    const products = [...filteredProducts]

    switch (sort) {
      case 'price_low_high':
        return products.sort((a, b) => a.price - b.price)
      case 'price_high_low':
        return products.sort((a, b) => b.price - a.price)
      case 'rating':
        return products.sort((a, b) => b.rating - a.rating)
      case 'newest':
        return products.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )
      case 'best_sellers':
        return products.sort((a, b) => b.sales - a.sales)
      case 'discount':
        return products.sort((a, b) => b.discount - a.discount)
      default:
        return products
    }
  }, [filteredProducts, sort])

  return (
    <div className="pt-20 pb-10">
      <div className="max-w-7xl mx-auto flex gap-7">

        {/* Sidebar */}
        <FilterSidebar
          allProducts={productsData}
          onFilterChange={handleFilterChange}
        />

        {/* Main content */}
        <div className="flex flex-col flex-1">

          {/* Sort Dropdown */}
          <div className="flex justify-end mb-4">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="relevance">Sort by: Relevance</option>
              <option value="price_low_high">Price: Low to High</option>
              <option value="price_high_low">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
              <option value="rating">Customer Rating</option>
              <option value="best_sellers">Best Sellers</option>
              <option value="discount">Discount</option>
            </select>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.length > 0 ? (
              sortedProducts.map(product => (
                <ProductCard key={product.id} {...product} />
              ))
            ) : (
              <p className="text-center col-span-full text-gray-500">
                No products found.
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Product
