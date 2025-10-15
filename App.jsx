import React, { useState } from "react";

const WHATSAPP_NUMBER = "+923110731685";

const sampleProducts = [
  { id: 1, name: "MBK Pro Home Jersey - White/Black", price: 2499, sizes: ["S","M","L","XL"], color: "White / Black", image: "https://via.placeholder.com/400x500?text=MBK+Home" },
  { id: 2, name: "MBK Away Jersey - Dark Red", price: 2599, sizes: ["S","M","L","XL"], color: "Dark Red", image: "https://via.placeholder.com/400x500?text=MBK+Away" },
  { id: 3, name: "MBK Third Jersey - Blue", price: 2299, sizes: ["S","M","L","XL","XXL"], color: "Blue", image: "https://via.placeholder.com/400x500?text=MBK+Third" }
];

export default function App(){
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);
  function addToCart(p,size="M",qty=1){
    setCart(prev => {
      const idx = prev.findIndex(i=>i.id===p.id && i.size===size);
      if(idx>-1){ const copy=[...prev]; copy[idx].qty+=qty; return copy;}
      return [...prev,{...p,size,qty}];
    });
  }
  function cartTotal(){ return cart.reduce((s,i)=>s + i.price * i.qty,0); }
  function checkoutWhatsApp(){
    if(cart.length===0){ alert("Cart empty"); return; }
    const lines = ["Hello MBK, I want to order:"];
    cart.forEach((it,i)=> lines.push(`${i+1}. ${it.name} - Size:${it.size} - Qty:${it.qty} - PKR ${it.price}`));
    lines.push(`Total: PKR ${cartTotal()}`,"Shipping Address:","Name:","Contact:");
    const text = encodeURIComponent(lines.join("\n"));
    const wa = `https://wa.me/${WHATSAPP_NUMBER.replace(/\\D/g,"")}?text=${text}`;
    window.open(wa,"_blank");
  }
  return (
    <div className="page">
      <header className="header">
        <div className="logo"><strong>MBK</strong></div>
        <div className="title">MBK Football Jersey Store</div>
        <div className="actions">
          <button onClick={checkoutWhatsApp}>WhatsApp</button>
          <button onClick={()=>alert('Open cart')}>Cart ({cart.length})</button>
        </div>
      </header>
      <main className="container">
        <h2>Football Jerseys</h2>
        <div className="grid">
          {sampleProducts.map(p=>(
            <div key={p.id} className="card">
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p className="muted">{p.color}</p>
              <div className="price">PKR {p.price}</div>
              <div className="row">
                <button onClick={()=>setSelected(p)}>View</button>
                <button onClick={()=>addToCart(p,p.sizes[1],1)}>Add</button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <footer className="footer">
        WhatsApp: 03110731685 — Instagram: coming soon
      </footer>
      {selected && (
        <div className="modal" onClick={()=>setSelected(null)}>
          <div className="modal-body" onClick={e=>e.stopPropagation()}>
            <img src={selected.image} alt="" />
            <h3>{selected.name}</h3>
            <p>{selected.color}</p>
            <div className="row">
              {selected.sizes.map(s=> <button key={s} onClick={()=>addToCart(selected,s,1)}>{s}</button>)}
            </div>
            <div className="row">
              <button onClick={()=>addToCart(selected,selected.sizes[1],1)}>Add to Cart</button>
              <button onClick={()=>{addToCart(selected,selected.sizes[1],1); checkoutWhatsApp();}}>Buy Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
