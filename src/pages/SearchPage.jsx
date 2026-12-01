import { useState } from 'react'

export default function SearchPage() {
  const [search, setSearch] = useState("cake")
  const [activeCat, setActiveCat] = useState("Cakes")
  const categories = ["All", "Cakes", "Cupcakes", "Brownies", "Donuts"]

  const products = [
    { name: "Strawberry Cake", price: 850, img: "/images/Cakes.jpeg", cat: "Cakes" },
    { name: "Chocolate Cake", price: 900, img: "/images/ChocolateCake.jpeg", cat: "Cakes" },
    { name: "Red Velvet Cake", price: 900, img: "/images/RedVelvet.jpeg", cat: "Cakes" },
  ]

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) && (activeCat==="All" || p.cat===activeCat))

  return (
    <div className="min-h-screen p-4" style={{backgroundColor: '#FFF0F3'}}>
      <div className="bg-white rounded-2xl px-4 py-3 flex justify-between items-center shadow-sm" style={{border: '1px solid #F8C8D4'}}>
        <h1 className="font-black flex items-center gap-2" style={{color: '#C94F72'}}>🧁 DESERTO</h1>
        <div className="flex gap-2 items-center">
          <span className="w-6 h-6 rounded-full flex items-center justify-center bg-white" style={{border: '1px solid #F8C8D4', color: '#C94F72'}}>♡</span>
          <span className="text-[10px] px-3 py-1 rounded-full text-white" style={{backgroundColor: '#C94F72'}}>Ubuy SL Qs</span>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-full px-4 py-3 flex items-center gap-2 shadow-sm" style={{border: '1px solid #F8C8D4'}}>
        <span>🔍</span>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search cakes..." className="flex-1 outline-none text-sm bg-transparent" />
        {search && <button onClick={()=>setSearch("")} className="text-gray-400">✕</button>}
      </div>

      <div className="flex gap-2 mt-4 overflow-x-auto">
        {categories.map(cat=>(
          <button key={cat} onClick={()=>setActiveCat(cat)} 
            className="px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition"
            style={activeCat===cat ? {backgroundColor: '#E989AB', color: 'white'} : {backgroundColor: 'white', color: '#C94F72', border: '1px solid #F8C8D4'}}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 mt-5">
        {filtered.map((p,i)=>(
          <div key={i} className="bg-white rounded-2xl p-2 shadow-sm" style={{border: '1px solid #F8C8D4'}}>
            <div className="rounded-xl overflow-hidden relative" style={{backgroundColor: '#FFF0F3'}}>
              <img src={p.img} className="w-full h-24 object-cover"/>
              <span className="absolute top-2 right-2 w-5 h-5 bg-white rounded-full flex items-center justify-center text-[10px]" style={{color: '#E989AB'}}>♡</span>
            </div>
            <h4 className="font-bold text-[11px] mt-2 truncate">{p.name}</h4>
            <p className="text-[11px] font-bold" style={{color: '#C94F72'}}>LKR {p.price}</p>
            <button className="w-full mt-2 py-1 rounded-full text-[10px] font-bold text-white flex justify-center gap-1" style={{backgroundColor: '#E989AB'}}>🛒 Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}