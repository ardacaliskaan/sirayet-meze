import Image from 'next/image'

const ProductCard = ({ product }) => {
  return (
    <div className="product-card bg-dark-light rounded-2xl overflow-hidden group">
      {/* Image Container */}
      <div className="relative h-48 md:h-56 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-light to-transparent opacity-60" />
        
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 right-3 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-gray-400 text-sm line-clamp-2">
            {product.description}
          </p>
        )}
      </div>
    </div>
  )
}

export default ProductCard
