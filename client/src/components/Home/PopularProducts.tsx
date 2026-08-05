import { useEffect, useState } from "react";
import type { Product } from "../../types";
import { dummyProducts } from "../../assets/assets";
import { ArrowRightIcon } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../ProductCard";

const PopularProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => {
    setProducts(dummyProducts.slice(0, 10));
  },[]);
  return (
    <section className="pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-semibold">Popular Products</h1>
            <p className="text-sm text-app-text-light mt-1">
              Top rated products this season
            </p>
          </div>
          <Link
            to="ptroducts"
            className="text-sm font-semibold
             text-app-orange hover:text-app-orange-dark flex 
             items-center gap-1 transition-colors"
          >
            View All <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-8">
           {products.map((product)=>{
              return (
                <ProductCard key={product._id} product={product}/>
              )
            })}
        </div>
      </div>
      <div></div>
    </section>
  );
};

export default PopularProducts;
