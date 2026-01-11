import React, { useContext, useState } from 'react';
import './CartSummary.css';
import { AppContext } from '../../context/AppContext';
import ReceiptPopUp from '../ReceiptPopUp/ReceiptPopUp';
import toast from 'react-hot-toast';
import { createOrder } from '../../Service/OrderService';

const CartSummary = ({ customerName, mobileNumber, setCustomerName, setMobileNumber }) => {
  const { cartItems, clearCart } = useContext(AppContext);

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [showPopUp, setShowPopUp] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(""); // New state for selected method

  const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const tax = totalAmount * 0.01;
  const grandTotal = totalAmount + tax;

  const handlePlaceOrder = async () => {
    if (!customerName || !mobileNumber) {
      toast.error("Please enter customer details.");
      return;
    }

    if (!paymentMethod) {
      toast.error("Please select a payment method.");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    const orderData = {
      customerName,
      mobileNumber,
      cartItems,
      subTotal: totalAmount,
      tax,
      grandTotal,
      paymentMethod: paymentMethod.toUpperCase()
    };

    setIsProcessing(true);

    try {
      const response = await createOrder(orderData);
      if (response.status === 201) {
        toast.success(paymentMethod === "cash" ? "Cash Received" : "Payment Successful via UPI");
        setOrderDetails(response.data);
        setShowPopUp(true);
        clearAll();
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to place order.");
    } finally {
      setIsProcessing(false);
    }
  };

  const clearAll = () => {
    setCustomerName("");
    setMobileNumber("");
    clearCart();
    setPaymentMethod("");
  };

  return (
    <div className= "mt-1">
      <div className="cart-summary-details m">
        <div className="d-flex justify-content-between mb-1">
          <span className="text-light">Item:</span>
          <span className="text-light">&#8377;{totalAmount.toFixed(2)}</span>
        </div>
        <div className="d-flex justify-content-between mb-1">
          <span className="text-light">Tax (1%):</span>
          <span className="text-light">&#8377;{tax.toFixed(2)}</span>
        </div>
        <div className="d-flex justify-content-between mb-3">
          <span className="text-light">Total:</span>
          <span className="text-light">&#8377;{grandTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment Method Selection */}
      <div className="mb-1">
        <label className="text-light mt-0">Select Payment Method:</label>
        <select
          className="form-select"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          disabled={isProcessing}
        >
          <option value="">-- Select --</option>
          <option value="cash">Cash</option>
          <option value="upi">UPI</option>
        </select>
      </div>

      {/* Place Order Button */}
      <div className="d-flex gap-3 mb-3">
        <button
          className="btn btn-success flex-grow-1"
          onClick={handlePlaceOrder}
          disabled={isProcessing}
        >
          {isProcessing ? "Processing..." : "Place Order"}
        </button>
      </div>

      {/* Receipt Popup */}
      {showPopUp && (
        <ReceiptPopUp
          show={showPopUp}
          onClose={() => setShowPopUp(false)}
          orderDetails={orderDetails}
        />
      )}
    </div>
  );
};

export default CartSummary;
