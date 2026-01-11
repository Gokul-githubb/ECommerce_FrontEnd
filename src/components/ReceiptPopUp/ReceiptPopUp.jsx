import React, { useEffect } from 'react'
import {toast} from 'react-hot-toast';
const ReceiptPopUp = ({show,OnClose,orderDetails}) => {

  useEffect((()=>{
    if(show && orderDetails){
      toast.success(
        <div>
          <strong>Order Placed Successfully!✅</strong><br/>
          <span>🧾 <strong>Order ID:</strong> {orderDetails.orderId}</span><br />
          <span>👤 <strong>Customer:</strong> {orderDetails.customerName}</span><br />
          <span>📱 <strong>Mobile:</strong> {orderDetails.mobileNumber}</span><br />
          <span>💰 <strong>Total:</strong> ₹{orderDetails.grandTotal?.toFixed(2)}</span>
        </div>,
        {duration:5000}
      );
    }
  }),[])
  return null;
}

export default ReceiptPopUp;