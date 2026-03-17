const Hero = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between mt-32 px-16 gap-20 md:pt-0">
      <div className="flex flex-col gap-6">
        <h1 className="text-4xl font-medium">Shop Smart. Shop Easy.</h1>
        <p className="font-medium">Discover the best deals on your favorite products with ShopEase.Your one-stop online shopping destination.</p>
        <span className="flex gap-4 mt-4">
        <button className="bg-black text-white px-4 py-1 rounded-lg hover:bg-gray-800/90">Shop Now</button>
        <button className="bg-black text-white px-4 py-1 rounded-lg hover:bg-gray-800/90">Explore Deals</button>
        </span>
      </div>
      <div className="flex items-center justify-center">
        <img src="/assets/hero.png" alt="hero" className="w-full mt-0 md:mt-0" />
      </div>
    </div>
  )
}

export default Hero