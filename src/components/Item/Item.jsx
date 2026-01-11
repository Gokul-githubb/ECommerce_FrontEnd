import React, { useContext } from 'react'
import './Item.css';
import { AppContext } from '../../context/AppContext';
const Item = ({itemName,itemPrice,itemImage,itemId}) => {
    const {addToCart}=useContext(AppContext);

    const handleAddToCart=()=>{
        addToCart({
            name:itemName,
            price:itemPrice,
            quantity:1,
            itemId:itemId ,
            itemImage:itemImage  
        })
    }

  return (
    <div className="item-card d-flex justify-content-center align-items-center p-3 rounded shadow-sm h-100 bg-dark">
        <div style={{position:'relative',marginRight:'15px'}}>
            <img className="item-image" src={itemImage} alt={itemName}  style={{width:"65px",height:"70px"}}/>
        </div>
        <div className="flex-grow-1">
            <h5 className='mb-1 text-light'>{itemName}</h5>
            <p className="mb-1 fw-bold text-light">&#8377;{itemPrice}</p>
        </div>
        <div className="d-flex flex-column gap-3 my-1  align-items-center"
        style={{height:'100%'}}>
            <i className="bi bi-cart-plus fs-4 text-warning"></i>
            <button className="btn btn-success btn-sm" onClick={handleAddToCart}>
                <i className="bi bi-plus"></i>
            </button>
        </div>
    </div>
  )
}

export default Item;