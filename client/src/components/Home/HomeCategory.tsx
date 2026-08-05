import { Link } from "react-router-dom"
import { categoriesData } from "../../assets/assets" // Make sure to import this

const HomeCategory = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div>
          <h2 className="text-2xl font-semibold">Browse Categories</h2>
          <p className="text-sm text-app-text-light mt-1">Find exactly what you need</p>
        </div>
        
        {/* Horizontal scroll container */}
        <div className="flex items-center mt-8 overflow-x-auto no-scrollbar gap-6">
          {categoriesData.map((cat) => {
            return (
              <Link 
                key={cat.slug} 
                to={`/products?category=${cat.slug}`} 
                onClick={() => window.scrollTo(0, 0)}
                className="group flex flex-col items-center gap-3 p-2 min-w-[100px]"
              >
                {/* Image Wrapper */}
                <div className="w-24 h-24 overflow-hidden rounded-md  border border-gray-100 bg-gray-50 flex items-center justify-center">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-115 transition-all duration-300"
                  />
                </div>
                {/* Category Text */}
                <span className="text-sm font-medium text-gray-700 group-hover:text-green-600 transition-colors text-center whitespace-nowrap">
                  {cat.name}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HomeCategory