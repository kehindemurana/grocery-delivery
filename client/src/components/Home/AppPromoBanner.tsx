import {assets} from '../../assets/assets'

const AppPromoBanner = () => {
  const {appPromoBannerData} = assets
  return (
    <section className="max-w-7xl mx-auto
     px-4 sm:px-6 lg:px-8 py-20 rounded-2xl
      bg-green-950 my-14">
       
        <div className='flex flex-col md:flex-row items-center 
        justify-between gap-8 xl:px-10'>
           {/*Left side content*/}
          <div className='text-center md:text-left'>
            <h2 className='text-white font-bold mb-3 sm:text-4xl text3xl'> {appPromoBannerData.title}</h2>
           <p className='text-white/70 mb-6 max-w-md'> {appPromoBannerData.description}</p>
            <div className='flex flex-wrap gap-3 justify-center md:justify-center'>
               <button className='px-6 py-3 bg-white text-green-950 font-semibold
                rounded-xl hover:bg-orange-100'>App Store</button> 
                   <button className='px-6 py-3 bg-white/10 text-white
                    font-semibold rounded-xl hover:bg-white/20
                     transition-colors border border-white/20'>Google Play</button>
            </div>
          </div>
             {/*Right side image*/}
    <img src={assets.delivery_truck2} alt=""
     className='max-w-60 sm:max-w-120 xl:pr-10 rounded-md'/>
        </div>

     
    </section>
  )
}

export default AppPromoBanner