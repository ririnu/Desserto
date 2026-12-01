export default function ProductDetails() {
  return (
    <div className="min-h-screen" style={{backgroundColor: '#FFF0F3'}}>
      
      <div className="bg-white px-4 py-3 flex justify-between items-center shadow-sm sticky top-0 z-10" style={{borderBottom: '1px solid #F8C8D4'}}>
        <h1 className="font-black" style={{color: '#C94F72'}}>🧁 DESERTO</h1>
        <button className="text-xs px-3 py-1 rounded-full text-white" style={{backgroundColor: '#C94F72'}}>Buy SL Qs</button>
      </div>

      <div className="max-w-5xl mx-auto p-4 grid md:grid-cols-2 gap-6 mt-4">
        
        <div className="bg-white rounded-2xl p-2 shadow-sm" style={{border: '1px solid #F8C8D4'}}>
          <div className="flex gap-2">
            <div className="flex flex-col gap-2">
              <div className="w-12 h-12 rounded-xl overflow-hidden" style={{border: '2px solid #C94F72'}}><img src="/images/Cakes.jpeg" className="w-full h-full object-cover"/></div>
              <div className="w-12 h-12 rounded-xl overflow-hidden" style={{border: '1px solid #F8C8D4'}}><img src="/images/ChocolateCake.jpeg" className="w-full h-full object-cover"/></div>
              <div className="w-12 h-12 rounded-xl overflow-hidden" style={{border: '1px solid #F8C8D4'}}><img src="/images/RedVelvet.jpeg" className="w-full h-full object-cover"/></div>
            </div>
            <div className="flex-1 rounded-2xl overflow-hidden relative" style={{backgroundColor: '#FFF0F3'}}>
              <img src="/images/Cakes.jpeg" className="w-full h-64 object-cover"/>
              <span className="absolute top-3 right-3 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm" style={{color: '#E989AB'}}>♡</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-black text-xl">Strawberry Cake</h2>
          <p className="text-xs mt-1">⭐⭐⭐⭐⭐ (124 reviews)</p>
          
          <div className="flex items-center gap-2 mt-2">
            <span className="font-black text-lg" style={{color: '#C94F72'}}>LKR 850</span>
            <span className="text-xs line-through text-gray-400">LKR 1,000</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full text-white" style={{backgroundColor: '#E989AB'}}>15% OFF</span>
          </div>

          <p className="text-xs text-gray-600 mt-3">A fresh and delicious strawberry cake made with premium ingredients.</p>

          <div className="flex items-center gap-3 mt-4">
            <span className="text-xs font-bold">Quantity:</span>
            <div className="flex items-center gap-2 rounded-full px-2 py-1" style={{backgroundColor: 'white', border: '1px solid #F8C8D4'}}>
              <button className="w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#FFF0F3', color: '#C94F72'}}>-</button>
              <span className="text-xs w-4 text-center">1</span>
              <button className="w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#FFF0F3', color: '#C94F72'}}>+</button>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button className="flex-1 py-3 rounded-full text-sm font-bold text-white flex justify-center gap-2" style={{backgroundColor: '#C94F72'}}>🛒 Add to Cart</button>
            <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center" style={{border: '1px solid #F8C8D4', color: '#C94F72'}}>♡</button>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="bg-white rounded-xl p-2 text-center" style={{border: '1px solid #F8C8D4'}}>
              <p className="text-[10px] font-bold" style={{color: '#C94F72'}}>🚚 Free Delivery</p><p className="text-[8px] text-gray-400">(for orders over LKR 2000)</p>
            </div>
            <div className="bg-white rounded-xl p-2 text-center" style={{border: '1px solid #F8C8D4'}}><p className="text-[10px] font-bold" style={{color: '#C94F72'}}>🛡️ Secure Payment</p></div>
            <div className="bg-white rounded-xl p-2 text-center" style={{border: '1px solid #F8C8D4'}}><p className="text-[10px] font-bold" style={{color: '#C94F72'}}>✅ Easy Returns</p></div>
          </div>

          <div className="flex gap-2 mt-4">
            <span className="text-[11px] px-3 py-1 rounded-full text-white" style={{backgroundColor: '#C94F72'}}>Description</span>
            <span className="text-[11px] px-3 py-1 rounded-full bg-white" style={{border: '1px solid #F8C8D4'}}>Reviews (124)</span>
            <span className="text-[11px] px-3 py-1 rounded-full bg-white" style={{border: '1px solid #F8C8D4'}}>Related Products</span>
          </div>
          <div className="bg-white rounded-xl p-3 mt-2 text-[11px] text-gray-600" style={{border: '1px solid #F8C8D4'}}>Soft sponge, fresh strawberries and smooth cream. Perfect for all occasions!</div>
        </div>
      </div>
    </div>
  )
}