import React, { useContext } from 'react'
import './CartItems.css';
import { AppContext } from '../../context/AppContext';
const CartItems = () => {
  const {cartItems,removeFromCart,updateQuantity}=useContext(AppContext);
  
  
  return (
   
    <div className="p-3 h-100 overflow-y-auto">
      {cartItems.length===0?
      <h6 className='text-light'>Your Cart is Empty</h6>
      :(
        <div className="cart-items-list">
           {console.log(cartItems)}
          {cartItems.map((cartItem,index) => (
            <div key={index} className="cart-item mb-3 p-3 bg-dark rounded">
              <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="mb-0 text-light">{cartItem.name}</h6>
                  <p className="mb-0 text-light">
                    &#8377;{(cartItem.price*cartItem.quantity).toFixed(2)}
                  </p>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex-align-items-center justify-content-between">
                  <button className="btn btn-danger btn-sm" onClick={()=>updateQuantity(cartItem.itemId,cartItem.quantity-1)}
                  disabled={cartItem.quantity===1}>
                    <i className="bi bi-dash"></i>
                  </button>&nbsp;
                  <span className='text-light'><b>{cartItem.quantity}</b></span>&nbsp;
                  <button className="btn btn-primary btn-sm" onClick={()=>updateQuantity(cartItem.itemId,cartItem.quantity+1)}>
                    <i className="bi bi-plus"></i>
                  </button>
                </div>
                <button className="btn btn-danger btn-sm" onClick={()=>removeFromCart(cartItem.itemId)} style={{width:'auto'}}>
                  <i className="bi bi-trash"></i>
                </button>
              </div> 
            </div>
          ))
        }
        </div>
      )}
    </div>
  )
}

export default CartItems;