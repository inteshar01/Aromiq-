import { useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { Search, Menu, X, Sparkles, ArrowRight, SlidersHorizontal, Plus, Trash2, ShoppingBag, Minus, ShoppingCart, CheckCircle2 } from 'lucide-react'

const initialPerfumes = [
  { id: 1, name: 'Amber Noir', brand: 'AROMIQ EDITION', family: 'Amber', notes: ['Amber', 'Vanilla', 'Sandalwood'], description: 'A warm, smooth amber fragrance with a soft vanilla finish.', price: 1450 },
  { id: 2, name: 'Velvet Tobacco', brand: 'AROMIQ EDITION', family: 'Woody', notes: ['Tobacco', 'Spice', 'Cedar'], description: 'A rich woody scent with aromatic spice and tobacco warmth.', price: 1650 },
  { id: 3, name: 'Vanilla Dusk', brand: 'AROMIQ EDITION', family: 'Gourmand', notes: ['Vanilla', 'Tonka', 'Musk'], description: 'Creamy vanilla and tonka balanced with clean musk.', price: 1350 },
  { id: 4, name: 'Ocean Muse', brand: 'AROMIQ EDITION', family: 'Fresh', notes: ['Marine', 'Bergamot', 'Musk'], description: 'A bright fresh scent inspired by sea air and citrus.', price: 1250 },
  { id: 5, name: 'Rose Éclat', brand: 'AROMIQ EDITION', family: 'Floral', notes: ['Rose', 'Jasmine', 'White Musk'], description: 'A modern floral blend with a delicate musky base.', price: 1500 },
  { id: 6, name: 'Smoked Woods', brand: 'AROMIQ EDITION', family: 'Woody', notes: ['Vetiver', 'Cedar', 'Leather'], description: 'Dry woods, earthy vetiver and a subtle leather accord.', price: 1750 }
]
const accords = ['Vanilla', 'Amber', 'Tobacco', 'Musk', 'Rose', 'Jasmine', 'Marine', 'Cedar', 'Leather', 'Bergamot', 'Sandalwood', 'Tonka']
const money = amount => `৳ ${Number(amount || 0).toLocaleString('en-BD')}`
const readStored = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback }
}

function Header({ cartCount }) {
  const [open, setOpen] = useState(false)
  return <header className="header"><Link className="logo" to="/">AROMIQ<span>.</span></Link>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav open' : 'nav'}>
      <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
      <NavLink to="/discover" onClick={() => setOpen(false)}>Discover</NavLink>
      <NavLink to="/catalogue" onClick={() => setOpen(false)}>Catalogue</NavLink>
      <NavLink to="/admin" onClick={() => setOpen(false)}>Admin</NavLink>
      <NavLink className="cart-nav" to="/cart" onClick={() => setOpen(false)}><ShoppingBag size={16}/> Cart <span className="cart-count">{cartCount}</span></NavLink>
      <NavLink className="nav-cta" to="/login" onClick={() => setOpen(false)}>Sign in</NavLink>
    </nav>
  </header>
}
function Footer() { return <footer className="footer"><b>AROMIQ<span>.</span></b><p>Find the fragrance that feels like you.</p><small>© 2026 AROMIQ. Student project demonstration.</small></footer> }

function PerfumeCard({ perfume, onAddToCart }) {
  return <article className="perfume-card"><div className={perfume.image ? "perfume-photo has-photo" : "perfume-photo"}>{perfume.image ? <img src={perfume.image} alt={perfume.name}/> : <div className="bottle"><span>{perfume.name.split(' ').map(x=>x[0]).join('')}</span></div>}</div><div className="card-body"><small>{perfume.brand}</small><h3>{perfume.name}</h3><p>{perfume.notes.join(' · ')}</p><div className="card-bottom"><strong>{money(perfume.price)}</strong><span>{perfume.family}</span></div><button className="add-cart-button" onClick={() => onAddToCart(perfume)}><ShoppingCart size={15}/> Add to cart</button></div></article>
}
function Home({ perfumes, onAddToCart }) {
  return <><section className="hero"><div className="hero-copy"><p className="eyebrow"><Sparkles size={15}/> YOUR SCENT, YOUR STORY</p><h1>Discover a scent<br/>that feels <em>like you.</em></h1><p className="hero-text">Explore fragrance notes, find your favourite accords, and discover perfumes that match your personality.</p><div className="hero-actions"><Link className="button gold" to="/discover">Find my fragrance <ArrowRight size={17}/></Link><Link className="button outline" to="/catalogue">Explore catalogue</Link></div><div className="hero-note">A MORE PERSONAL WAY TO DISCOVER PERFUME</div></div><div className="hero-art"><div className="orb orb-one"></div><div className="hero-bottle"><div className="cap"></div><div className="bottle-label">AROMIQ<small>EAU DE PARFUM</small></div></div><div className="art-caption">THE ART OF SCENT <span>01 / 06</span></div></div></section><section className="section"><div className="section-heading"><div><p className="eyebrow">CURATED FOR YOU</p><h2>Explore fragrances</h2></div><Link to="/catalogue" className="text-link">View all <ArrowRight size={16}/></Link></div><div className="cards">{perfumes.slice(0,3).map(p=><PerfumeCard key={p.id} perfume={p} onAddToCart={onAddToCart}/>)}</div></section></>
}
function Discover({ perfumes, onAddToCart }) {
  const [selected,setSelected] = useState([])
  const matches = perfumes.filter(p=>selected.length===0 || selected.some(a=>p.notes.map(n=>n.toLowerCase()).includes(a.toLowerCase())))
  const toggle = a => setSelected(s=>s.includes(a)?s.filter(x=>x!==a):[...s,a])
  return <main className="page"><p className="eyebrow">PERSONAL FRAGRANCE FINDER</p><h1>What notes do you <em>love?</em></h1><p className="intro">Choose one or more accords. We'll show you fragrances that contain those notes.</p><div className="accords">{accords.map(a=><button key={a} className={selected.includes(a)?'chip selected':'chip'} onClick={()=>toggle(a)}>{a}</button>)}</div><div className="section-heading result-heading"><div><p className="eyebrow">YOUR MATCHES</p><h2>{matches.length} fragrances found</h2></div><button className="clear" onClick={()=>setSelected([])}>Clear selection</button></div><div className="cards">{matches.map(p=><PerfumeCard key={p.id} perfume={p} onAddToCart={onAddToCart}/>)}</div></main>
}
function Catalogue({ perfumes, onAddToCart }) {
  const [search,setSearch] = useState('')
  const [family,setFamily] = useState('All')
  const shown = perfumes.filter(p=>(family==='All'||p.family===family) && (p.name+' '+p.notes.join(' ')).toLowerCase().includes(search.toLowerCase()))
  return <main className="page"><p className="eyebrow">THE COLLECTION</p><h1>Perfume <em>catalogue</em></h1><p className="intro">Browse the collection and explore fragrance families and notes.</p><div className="filters"><label className="search"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search perfumes or notes..."/></label><label className="select"><SlidersHorizontal size={17}/><select value={family} onChange={e=>setFamily(e.target.value)}>{['All','Amber','Woody','Gourmand','Fresh','Floral'].map(x=><option key={x}>{x}</option>)}</select></label></div><p className="muted">{shown.length} results</p><div className="cards">{shown.map(p=><PerfumeCard key={p.id} perfume={p} onAddToCart={onAddToCart}/>)}</div></main>
}
function Cart({ cart, setCart }) {
  const navigate = useNavigate()
  const subtotal = cart.reduce((sum,item)=>sum+item.price*item.quantity,0)
  const changeQty = (id, amount) => setCart(old=>old.map(item=>item.id===id?{...item,quantity:Math.max(1,item.quantity+amount)}:item))
  const remove = id => setCart(old=>old.filter(item=>item.id!==id))
  return <main className="page"><p className="eyebrow">YOUR SELECTION</p><h1>Shopping <em>cart</em></h1><p className="intro">Review your fragrances before proceeding to checkout.</p>
    {cart.length===0 ? <div className="empty-cart"><ShoppingBag size={34}/><h2>Your cart is empty</h2><p className="intro">Explore the catalogue and add a fragrance you love.</p><Link className="button gold" to="/catalogue">Explore catalogue <ArrowRight size={16}/></Link></div> :
    <div className="cart-layout"><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.id}><div className="cart-mini-bottle">{item.name.split(' ').map(x=>x[0]).join('')}</div><div className="cart-item-info"><small>{item.brand}</small><h3>{item.name}</h3><p>{item.notes.join(' · ')}</p><strong>{money(item.price)}</strong></div><div className="cart-item-actions"><div className="qty-control"><button onClick={()=>changeQty(item.id,-1)} aria-label="Decrease quantity"><Minus size={14}/></button><span>{item.quantity}</span><button onClick={()=>changeQty(item.id,1)} aria-label="Increase quantity"><Plus size={14}/></button></div><button className="remove-button" onClick={()=>remove(item.id)}><Trash2 size={15}/> Remove</button></div></div>)}</div>
      <aside className="order-summary"><h2>Order summary</h2><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div><span>Delivery</span><span>Calculated later</span></div><div className="summary-total"><span>Total</span><strong>{money(subtotal)}</strong></div><button className="button gold checkout-button" onClick={()=>navigate('/checkout')}>Proceed to checkout <ArrowRight size={16}/></button><p>Delivery charges will be confirmed before dispatch.</p></aside></div>}
  </main>
}
function Checkout({ cart, setCart, setLastOrder }) {
  const navigate = useNavigate()
  const [form,setForm] = useState({name:'',phone:'',email:'',address:'',city:'Chattogram',payment:'COD',sender:'',transaction:''})
  const [error,setError] = useState('')
  const subtotal = cart.reduce((sum,item)=>sum+item.price*item.quantity,0)
  const update = e => setForm(old=>({...old,[e.target.name]:e.target.value}))
  const submit = e => {
    e.preventDefault()
    if (!cart.length) { setError('Your cart is empty. Add a perfume before checkout.'); return }
    if (!/^01[3-9]\d{8}$/.test(form.phone.replace(/[\s-]/g,''))) { setError('Enter a valid Bangladesh mobile number (11 digits, starting with 01).'); return }
    if (form.payment !== 'COD' && (!form.sender.trim() || !form.transaction.trim())) { setError('For mobile payment, enter the sender number and transaction ID.'); return }
    const order = { id:'ARQ'+Date.now().toString().slice(-8), createdAt:new Date().toISOString(), customer:{name:form.name,phone:form.phone,email:form.email,address:form.address,city:form.city}, payment:form.payment, paymentStatus:form.payment==='COD'?'Pay on delivery':'Awaiting manual verification', sender:form.sender, transaction:form.transaction, items:cart, total:subtotal }
    const orders = readStored('aromiq_orders',[])
    localStorage.setItem('aromiq_orders',JSON.stringify([...orders,order]))
    localStorage.setItem('aromiq_last_order',JSON.stringify(order))
    setLastOrder(order); setCart([]); navigate('/order-success')
  }
  if (!cart.length) return <main className="page narrow"><p className="eyebrow">CHECKOUT</p><h1>Your cart is <em>empty</em></h1><p className="intro">Add a fragrance to your cart before checkout.</p><Link className="button gold" to="/catalogue">Browse perfumes</Link></main>
  return <main className="page"><p className="eyebrow">ALMOST YOURS</p><h1>Secure <em>checkout</em></h1><p className="intro">Enter your delivery details and choose a payment method.</p><div className="checkout-layout"><form className="checkout-form" onSubmit={submit}><section className="checkout-section"><h2>Contact & delivery</h2><div className="form-grid"><label>Full name<input name="name" required value={form.name} onChange={update} placeholder="Your full name"/></label><label>Mobile number<input name="phone" required value={form.phone} onChange={update} placeholder="01XXXXXXXXX"/></label><label>Email address (optional)<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com"/></label><label>City<input name="city" required value={form.city} onChange={update}/></label><label className="full-field">Full delivery address<textarea name="address" required value={form.address} onChange={update} placeholder="House, road, area, district"/></label></div></section><section className="checkout-section"><h2>Payment method</h2><div className="payment-options"><label className={form.payment==='COD'?'payment-option chosen':'payment-option'}><input type="radio" name="payment" value="COD" checked={form.payment==='COD'} onChange={update}/><span><b>Cash on Delivery</b><small>Pay when your order arrives</small></span></label><label className={form.payment==='bKash'?'payment-option chosen':'payment-option'}><input type="radio" name="payment" value="bKash" checked={form.payment==='bKash'} onChange={update}/><span><b>bKash</b><small>Manual payment confirmation</small></span></label><label className={form.payment==='Nagad'?'payment-option chosen':'payment-option'}><input type="radio" name="payment" value="Nagad" checked={form.payment==='Nagad'} onChange={update}/><span><b>Nagad</b><small>Manual payment confirmation</small></span></label></div>{form.payment!=='COD'&&<div className="manual-payment-note"><b>{form.payment} payment instructions</b><p>Send the order total to your store's {form.payment} merchant/personal number, then enter the sender number and transaction ID below. Replace this instruction with your verified payment number before accepting real orders.</p><label>Sender mobile number<input name="sender" value={form.sender} onChange={update} required placeholder="01XXXXXXXXX"/></label><label>Transaction ID<input name="transaction" value={form.transaction} onChange={update} required placeholder="Enter transaction ID"/></label></div>}</section>{error&&<p className="form-error">{error}</p>}<button className="button gold place-order" type="submit">Place order <ArrowRight size={16}/></button></form><aside className="order-summary checkout-summary"><h2>Your order</h2>{cart.map(item=><div className="checkout-product" key={item.id}><span>{item.name} × {item.quantity}</span><strong>{money(item.price*item.quantity)}</strong></div>)}<div className="summary-total"><span>Total</span><strong>{money(subtotal)}</strong></div><p>By placing your order, you confirm that the delivery information is correct.</p></aside></div></main>
}
function OrderSuccess({ lastOrder }) {
  const order = lastOrder || readStored('aromiq_last_order',null)
  return <main className="page narrow success-page"><CheckCircle2 size={54}/><p className="eyebrow">ORDER RECEIVED</p><h1>Thank <em>you!</em></h1>{order?<><p className="intro">Your order has been saved successfully. Keep your order number for reference.</p><div className="success-order"><span>Order number</span><strong>{order.id}</strong><span>Payment method</span><strong>{order.payment}</strong><span>Payment status</span><strong>{order.paymentStatus}</strong><span>Order total</span><strong>{money(order.total)}</strong></div></>:<p className="intro">Your order confirmation is not available in this browser session.</p>}<p className="payment-disclaimer">This demo stores orders in this browser only. It does not send orders to a server or automatically verify mobile payments.</p><Link className="button gold" to="/catalogue">Continue shopping <ArrowRight size={16}/></Link></main>
}
function Login() { const [email,setEmail]=useState(''); return <main className="page narrow"><p className="eyebrow">WELCOME TO AROMIQ</p><h1>Sign <em>in</em></h1><p className="intro">This is a front-end demonstration form.</p><form className="login-form" onSubmit={e=>{e.preventDefault();alert('Demo sign-in submitted for '+email)}}><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input type="password" required minLength="4" placeholder="Enter password"/></label><button className="button gold" type="submit">Sign in <ArrowRight size={17}/></button></form></main> }
function Admin({ perfumes,setPerfumes }) {
  const [name,setName]=useState(''); const [family,setFamily]=useState('Amber'); const [notes,setNotes]=useState('')
  const [price,setPrice]=useState('1400'); const [image,setImage]=useState(''); const [imageError,setImageError]=useState('')
  const chooseImage=e=>{
    const file=e.target.files?.[0]
    if(!file)return
    if(!file.type.startsWith('image/')){setImageError('Please choose an image file.');e.target.value='';return}
    if(file.size>1500000){setImageError('Image is too large. Please use an image under 1.5 MB.');e.target.value='';return}
    const reader=new FileReader()
    reader.onload=()=>{setImage(String(reader.result));setImageError('')}
    reader.onerror=()=>setImageError('Could not read this image. Please try another file.')
    reader.readAsDataURL(file)
  }
  const add=e=>{e.preventDefault(); if(!name.trim())return;setPerfumes(old=>[...old,{id:Date.now(),name,brand:'AROMIQ EDITION',family,notes:notes.split(',').map(x=>x.trim()).filter(Boolean),description:'Added from the admin demo.',price:Number(price)||1400,image}]);setName('');setNotes('');setPrice('1400');setImage('');setImageError('');e.target.reset()}
  return <main className="page"><p className="eyebrow">MANAGE THE COLLECTION</p><h1>Admin <em>dashboard</em></h1><p className="intro">Add perfume details and upload a product photo to display in the catalogue. Changes are saved in this browser.</p><form className="admin-form admin-form-expanded" onSubmit={add}><input required value={name} onChange={e=>setName(e.target.value)} placeholder="Perfume name"/><select value={family} onChange={e=>setFamily(e.target.value)}>{['Amber','Woody','Gourmand','Fresh','Floral'].map(x=><option key={x}>{x}</option>)}</select><input value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Notes, separated by commas"/><input type="number" min="1" value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price (BDT)"/><label className="image-upload-field">Perfume display photo<input type="file" accept="image/*" onChange={chooseImage}/><small>JPG, PNG or WEBP · maximum 1.5 MB</small></label>{image&&<div className="image-preview-wrap"><img className="admin-image-preview" src={image} alt="Selected perfume preview"/><button type="button" className="remove-button" onClick={()=>setImage('')}>Remove photo</button></div>}{imageError&&<p className="form-error">{imageError}</p>}<button className="button gold"><Plus size={16}/> Add perfume</button></form><div className="admin-list">{perfumes.map(p=><div className="admin-row" key={p.id}><div><b>{p.name}</b><small>{p.family} · {p.notes.join(', ')}</small></div><button className="icon-button" onClick={()=>setPerfumes(old=>old.filter(x=>x.id!==p.id))} aria-label={'Delete '+p.name}><Trash2 size={17}/></button></div>)}</div></main>
}
export default function App() {
  const [perfumes,setPerfumesState]=useState(()=>readStored('aromiq_perfumes',initialPerfumes))
  const setPerfumes = updater => setPerfumesState(old => {
    const next = typeof updater === 'function' ? updater(old) : updater
    try { localStorage.setItem('aromiq_perfumes',JSON.stringify(next)) } catch { alert('Browser storage is full. Try a smaller perfume image.') }
    return next
  })
  const [cart,setCartState]=useState(()=>readStored('aromiq_cart',[]))
  const [lastOrder,setLastOrder]=useState(()=>readStored('aromiq_last_order',null))
  const data=useMemo(()=>perfumes,[perfumes])
  const setCart = updater => setCartState(old => {
    const next = typeof updater === 'function' ? updater(old) : updater
    localStorage.setItem('aromiq_cart',JSON.stringify(next))
    return next
  })
  const addToCart = perfume => {
    setCart(old => {
      const existing=old.find(item=>item.id===perfume.id)
      return existing?old.map(item=>item.id===perfume.id?{...item,quantity:item.quantity+1}:item):[...old,{...perfume,quantity:1}]
    })
  }
  const cartCount=cart.reduce((sum,item)=>sum+item.quantity,0)
  return <div className="app-shell"><Header cartCount={cartCount}/><Routes>
    <Route path="/" element={<Home perfumes={data} onAddToCart={addToCart}/>}/>
    <Route path="/discover" element={<Discover perfumes={data} onAddToCart={addToCart}/>}/>
    <Route path="/catalogue" element={<Catalogue perfumes={data} onAddToCart={addToCart}/>}/>
    <Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>}/>
    <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} setLastOrder={setLastOrder}/>}/>
    <Route path="/order-success" element={<OrderSuccess lastOrder={lastOrder}/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/admin" element={<Admin perfumes={data} setPerfumes={setPerfumes}/>}/>
    <Route path="*" element={<Home perfumes={data} onAddToCart={addToCart}/>}/>
  </Routes><Footer/></div>
}
