import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { MinusIcon, PlusIcon, ShoppingBag, ShoppingBagIcon, Trash2Icon, XIcon } from "lucide-react";


const CartSidebar = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const{items, updateQuantity,removeFromCart,
     cartTotal, isCartOpen, setIsCartOpen} = useCart()
  const navigate = useNavigate();
  if(!isCartOpen) return null
  const deliveryFee = cartTotal > 20 ? 0 : 1.99;
  const grandTotal = cartTotal + deliveryFee

  return (
    <>
    {/*overlay*/}
    <div onClick={()=>setIsCartOpen(false)} className="fixed inset-0
     bg-black/40 z-50 transition-opacity"/>
     
    {/*sidebar*/}
    <div className="fixed right-0
     top-0 h-full w-full max-w-md
      bg-white z-50 shadow-2xl flex 
      flex-col animate-slide-in-right">
        {/*Header*/}
        <div className="flex items-center
         justify-between p-5 border-b border-app-border "> 
        <div className="flex items-center gap-2">
          <ShoppingBag className="size-5"/>
          <h2 className="text-lg font-medium">Your cart</h2>
          <span className="px-2 py-0.5 text-xs font-semibold 
          bg-app-app-cream rounded-full">{items.length} items</span>
        </div>
        <button onClick={()=>setIsCartOpen(false)} className="p-2 rounded-xl hover:bg-app-cream transition-colors">
          <XIcon className='size-5'/>
        </button>
        </div>
    
    {/*items*/}
    <div className="flex-1 overflow-y-auto p-5 space-y-4">
      {items.length === 0 ? (
        <div className="flex flex-col items-center 
        justify-center h-full text-center">
          <ShoppingBagIcon className="size-16  text-app-border mb-4"/>
          <h4 className="text-lg font-medium mb-1">Your cart is empty</h4>
        </div>
      ) : (items.map((item)=>{
        return(
          <div key={item.product._id} className="flex gap-3
           bg-app-cream/60 rounded-xl p-3">
            <img src={item.product.image} alt="" className="size-16 rounded-lg object-cover shrink-0"/>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold truncate">
                {item.product.name}
              </h4>
              <p className="text-xs text-app-text-light">{currency}{item.product.price.toFixed(2)} / {item.product.unit}</p>
                <div className="flex items-center gap-1.5">
                <button onClick={()=>updateQuantity(item.product._id, item.quantity - 1)}>
                  <MinusIcon className="size-3"/>
                </button>
                <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                 <button onClick={()=>updateQuantity(item.product._id, item.quantity + 1)}>
                  <PlusIcon className="size-3"/>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between mt-2">
            
              <div className="flex items-center gap-2">
                <span className="">{currency}{(item.product.price * item.quantity).toFixed(2)}</span>
                <button onClick={()=>removeFromCart(item.product._id)} className="p-1 text-app-text-light
                 hover:text-app-error transition-colors">
                  <Trash2Icon className='size-4'/>
                </button>
              </div>
            </div>
            
           </div>
        )
      }))}
    </div>

    {/* Footer / Summary Section */}
        {items.length > 0 && (
          <div className="border-t border-app-border p-5
           bg-gray-50 space-y-4">
            <div className="space-y-1.5 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{currency}{cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "Free" : `${currency}${deliveryFee.toFixed(2)}`}</span>
              </div>
              <hr className="border-app-border my-2" />
              <div className="flex justify-between text-base font-semibold text-gray-900">
                <span>Total</span>
                <span>{currency}{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={() => {
                setIsCartOpen(false);
                navigate("/checkout");window.scrollTo(0,0)
              }}
              className="w-full bg-orange-500 text-white py-3 rounded-xl 
              font-medium hover:bg-gray-800 transition-colors"
            >
              Checkout
            </button>
          </div>
        )}
    </div>
    </>
  )
}

export default CartSidebar