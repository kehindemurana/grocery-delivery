import { useEffect, useState } from "react"
import { assets } from "../assets/assets"
import { Link } from "react-router-dom";
import { BikeIcon, Loader2, LucideBell, MailIcon, UserIcon } from "lucide-react";

const Login = () => {
  const [isLoginState, setIsLoginState] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async(e)=>{
    e.preventDefault()
    setLoading(true)

  }
  useEffect(()=>{
    if(!loading) return;
    const timer = setTimeout(()=>{window.location.href='/'},1000) 
    return ()=>{
      clearTimeout(timer)
    }
  },[loading])
  return (
    <div className="min-h-screen flex">
      {/*left side  */}
      <div className="hidden lg:flex lg:w-1/2 bg-app-green
       relative items-center justify-center">
        <img src={assets.hero_image1} alt="" className="absolute inset-0 object-cover h-full bg-center opacity-25"/>
         <div className="relative text-center px-12">
        <h2 className="text-4xl font-semibold text-white mb-4">Welcome back to Instacart</h2>
        <p className="text-black">Fresh groceries and organic produce,
           delivered to your doorstep.</p>
      </div>
       </div>
      {/* Right side */}
     <div className="flex-1 flex-center px-4 py-12 bg-app-cream">
      <div className="w-full max-w-md mx-auto">
        {/*form header message*/}
        <div className="text-center mb-8">
          <Link to='/' className="inline-flex items-center gap-2 mb-6">
          <BikeIcon className="size-8 text-app-green"/>
          <span className="text-2xl font-semibold text-app-green">Instacart</span>
          </Link>
          <h1 className="font-bold text-xl">
             {isLoginState ? 'Sign in to your account' : 'sign up for an account'}
          </h1>
          <p className="text-sm text-app-text-light">
            {isLoginState ? 'Dont have an account' : 'Already have an account'}
            <button onClick={()=>setIsLoginState(!isLoginState)}
              className="text-orange-500 ml-1 font-semibold 
              hover:text-orange-600 transition-colors">{isLoginState ? 'Create one' : 'Sign in'}</button>
          </p>
         
        </div>
        {/*Login/Register form */}
        <form action="" onSubmit={handleSubmit} className="space-y-5">
          {!isLoginState && (
            

            <label className="text-sm flex flex-col gap-3">
              Name 
              <div className="relative flex items-center w-full max-w-sm">
                <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-app-text-light"/>
              
                <input type="text"
                 value={name}
                  onChange={(e)=>setName(e.target.value)}
                  required
                  placeholder="Enter your name"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300
                   rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                   </div>
             
            </label>
          )}
           <label className="text-sm flex flex-col gap-3">
              Email Address
              <div className="relative flex items-center w-full max-w-sm">
                <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-app-text-light"/>
              
                <input type="email"
                 value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300
                   rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                   </div>
             
            </label>
               <label className="text-sm flex flex-col gap-3">
                Password
              <div className="relative flex items-center w-full max-w-sm">
                <MailIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-app-text-light"/>
              
                <input type="password"
                 value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300
                   rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                   </div>
             
            </label>
            <button type="submit" className="flex-center w-full py-3 bg-green-900 text-white font-semibold
             rounded-xl hover:bg-green-800 transition-colors disabled-opacity-50">{loading ? <Loader2 className="animate-spin"/> : isLoginState ? 'Sign In' : 'SignUp' }</button>
        </form>
      </div>
     </div>
    </div>
  )
}

export default Login