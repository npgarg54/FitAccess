import React from "react";
import { Minus, Plus, Trash2, X, ShoppingBag, ArrowRight, Wallet } from "lucide-react";
import { useApp } from "../../context/AppContext";
import "./CartDrawer.css";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, changeQuantity, removeFromCart, checkoutCart, user, setNotice } = useApp();
  const total = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (!cartOpen) return null;
  return <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
    <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart" onClick={event => event.stopPropagation()}>
      <div className="cart-header">
        <div className="cart-heading"><ShoppingBag className="text-accent"/><div><h2>Your Cart</h2><p className="muted">{count} item{count === 1 ? "" : "s"}</p></div></div>
        <button className="btn btn-outline" aria-label="Close cart" onClick={() => setCartOpen(false)}><X size={18}/></button>
      </div>
      <div className="cart-items">
        {!cart.length ? <div className="cart-empty"><ShoppingBag size={44} className="text-accent"/><h3>Your cart is empty</h3><p className="muted">Add gear or supplements from the store.</p></div> : cart.map(item => <article className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name}/><div className="cart-item-info"><strong>{item.name}</strong><span className="text-accent">₹{Number(item.price).toLocaleString("en-IN")}</span><div className="cart-qty"><button aria-label={`Decrease ${item.name}`} onClick={() => changeQuantity(item.id,-1)}><Minus size={14}/></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name}`} onClick={() => changeQuantity(item.id,1)}><Plus size={14}/></button><button className="remove-item" aria-label={`Remove ${item.name}`} onClick={() => removeFromCart(item.id)}><Trash2 size={14}/></button></div></div>
        </article>)}
      </div>
      {cart.length > 0 && <div className="cart-summary"><div className="cart-total"><span>Order total</span><strong>₹{total.toLocaleString("en-IN")}</strong></div><div className="wallet-row"><span><Wallet size={15}/> FitAccess Wallet</span><strong>₹{(user?.walletBalance || 0).toLocaleString("en-IN")}</strong></div>{!user && <p className="cart-warning">Sign in to pay using your wallet.</p>}{user && user.walletBalance < total && <p className="cart-warning">Your wallet balance is too low for this order.</p>}<button className="btn btn-primary cart-checkout" onClick={() => user ? checkoutCart() : setNotice("Please sign in before checkout")}><span>Pay with Wallet</span><ArrowRight size={17}/></button><p className="muted cart-disclaimer">Demo checkout only. No real payment is processed.</p></div>}
    </aside>
  </div>;
}
