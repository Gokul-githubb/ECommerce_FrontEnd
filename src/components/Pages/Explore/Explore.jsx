import React, { useContext, useState } from 'react'
import './Explore.css';
import { AppContext } from '../../../context/AppContext';
import DisplayCategory from '../../DisplayCategory/DisplayCategory';
import DisplayItems from '../../DisplayItems/DisplayItems';
import CustomerForm from '../../Forms/CustomerForm/CustomerForm';
import CartItems from '../../CartItems/CartItems';
import CartSummary from '../../CartSummary/CartSummary';
const Explore = () => {

  const {categories} =useContext(AppContext);
  const [selectedCategory,setSelectedCategory]=useState("");
  const [mobileNumber,setMobileNumber]=useState("");
  const [customerName,setCustomerName]=useState("");
  
  return (
    <div className="explore-container text-light">
      <div className="left-column">
       
        <div className="first-row" style={{overflowY:'auto'}}>
          <DisplayCategory 
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          />
          
        </div>

        <hr className='horizontal-line'/>

        <div className="second-row" style={{overflowY:'auto'}}>
          <DisplayItems selectedCategory={selectedCategory}/>
        </div>
      </div>

      <div className="right-column">
      <div className="customer-form-container d-flex flex column align-items-center" style={{height:'15%'}}>
          <CustomerForm
          customerName={customerName}
          mobileNumber={mobileNumber}
          setCustomerName={setCustomerName}
          setMobileNumber={setMobileNumber}
          />
      </div>

      <hr className='my-3 text-light'/>
      <div className="cart-items" style={{height:'55%',overflowY:'auto'}}>
          <CartItems/>
      </div>

      <div className="cart-summary-container" style={{height:'30%'}}>
          <CartSummary
          customerName={customerName}
          mobileNumber={mobileNumber}
          setCustomerName={setCustomerName}
          setMobileNumber={setMobileNumber}
          />
      </div>
      </div>
    </div>
  )
}

export default Explore;