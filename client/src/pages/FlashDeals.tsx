import { useEffect, useState } from "react"
import type { Product } from "../types/types"
import {dummyProducts} from '../assets/assets'
import { Zap} from "lucide-react";
import Loading from "../components/Loading";
import ProductCard from "../components/ProductCard";


const FlashDeals = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  if (dummyProducts.length > 0) {
    console.log("First product sample structure:", dummyProducts[0]);
    console.log("First product stock check:", dummyProducts[0]?.stock);
    
    const available = dummyProducts.filter((p: any) => p && Number(p.stock) > 0);
    console.log("Filtered active products total:", available.length);
    
    setProducts(available);
  }
  setLoading(false);
}, [dummyProducts]);
  return (
    <div className="min-h-screen bg-app-cream ">
      {/*Banner*/}
      <div className="bg-linear-to-r from-app-orange to-app-orange-dark text-white p-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center  gap-2 mb-8">
            <Zap className="size-6 fill-white"/>
            <h1 className="text-3xl font-semibold">Flash Deals</h1>
           <Zap className="size-6 fill-white"/>

          </div>
          <p className="text-white/80 max-w-md mx-auto">
          Limited-time offers on your favourite organic products. Grab them before they are gone!
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (<Loading/>):(
          products.length === 0 ? (
            <div className="text-center py-16">
              <Zap className="size-16 text-app-border mx-auto mb-4"/>
              <h2>No deals right now</h2>
              <p className="text-sm text-app-text-light">Check back for amazing offers</p>
            </div>
          ) : (
           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
  {products.map((product) => (
    <ProductCard key={product._id} product={product} />
  ))}
</div>
          )
        )}
      </div>
    </div>
  )
}

export default FlashDeals