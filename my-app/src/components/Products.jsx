const Products = () => {
  return (
  <div>      
    <div className="flex flex-col md:flex-row items-center justify-between mt-32 px-16 gap-20 md:pt-0">
        <div className="flex flex-col gap-6 ">
          <div className=" flex flex-col font-medium bg-blue-300 items-center justify-center p-4 rounded-lg">
            <img src="/assets/hero.png" alt="product1" className="w-full md:w-1/2 mt-0 md:mt-0" />
            <h1 className="text-xl font-medium">Blue Jean</h1>
            <p className="font-medium">$19.99</p>
          </div>
        </div>
        <div className="flex flex-col gap-4 items-center justify-center p-4">
          <p className="w-full mt-0 md:mt-0">Shop smart with our exclusive deals!</p>
          <button className="bg-black text-white px-4 py-1 rounded-lg hover:bg-gray-800/90">Shop Now</button>
        </div>        
    </div>
    
    <div className="flex flex-col-reverse md:flex-row items-center justify-between mt-32 px-16 gap-20 md:pt-0">
        <div className="flex flex-col gap-6 ">
          <div className=" flex flex-col font-medium bg-blue-300 items-center justify-center p-4 rounded-lg">
            <img src="/assets/hero.png" alt="product1" className="w-full md:w-1/2 mt-0 md:mt-0" />
            <h1 className="text-xl font-medium">Blue Jean</h1>
            <p className="font-medium">$19.99</p>
          </div>
        </div>
        <div className="flex flex-col gap-4 items-center justify-center p-4">
          <p className="w-full mt-0 md:mt-0">Shop smart with our exclusive deals!</p>
          <button className="bg-black text-white px-4 py-1 rounded-lg hover:bg-gray-800/90">Shop Now</button>
        </div>        
    </div>

  </div>
    

      
    
    
    
  )
}

export default Products