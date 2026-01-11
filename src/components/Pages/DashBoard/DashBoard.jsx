import React, { useEffect,useState} from 'react'
import './DashBoard.css';
import { fetchDashBoardData } from '../../../Service/DashboardService';
import {toast} from 'react-hot-toast';
import Advertisement from '../../Advertisement/Advertisement';
const DashBoard = () => {

  const [data,setData]=useState(null);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{
      const fetchData= async()=>{
        try{
          const response=await fetchDashBoardData();
          setData(response.data);
        }
        catch(error){
          console.error(error);
          toast.error("Unable to fetch Dashboard data");
        }finally{
          setLoading(false);
        }
      }

      fetchData();
  },[]);

  if(loading){
    return <div className="loading">Loading DashBoard...</div>
  }
  if(!data){
    return <div className="error">Unable to Load Data...</div>
  }
  return (
      <div className="dashboard-wrapper">
        <div className="dashboard-container">
          {/*<Advertisement/>*/}
          {console.log(import.meta.env.VITE_API_URL)}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="bi bi-currency-rupee"></i>
              </div>
              <div className="stat-content">
                <h3>Today's Sales</h3>
                <p>&#8377;{data.todaySales.toFixed(2)}</p>
              </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="bi bi-cart-check"></i>
                </div>
                <div className="stat-content">
                  <h3>Today's Orders</h3>
                  <p>{data.todayOrderCount}</p>
                </div>
              </div>
            
            </div>


            {/* Recent ORders */}
            <div className="recent-orders-card">
              <h3 className="recent-orders-title">
                <i className="bi bi-clock-history"></i>
                Recent Orders
              </h3>

              {/*Table*/}
              <div className="orders-table-container">
                <table className='orders-table'>
                  <thead>
                    <tr>
                      <td>OrderID</td>
                      <td>Customer</td>
                      <td>Amount</td>
                      <td>Payment</td>
                      <td>Status</td>
                      <td>Time</td>
                    </tr>
                  </thead>
                  <tbody>
                   {data.recentOrders.map((order)=>(
                     <tr key={order.orderId}>
                       <td>{order.orderId.substring(0,8)}...</td>
                       <td>{order.customerName}</td>
                       <td>&#8377;{order.grandTotal.toFixed(2)}</td>
                       <td>
                       <span className={`payment-method ${order.paymentMethod.toLowerCase()}`}>
                        {order.paymentMethod}
                       </span>
                       </td>
                       <td>
                       <span className={`status-badge ${order.paymentDetails.status.toLowerCase()}`}>
                         {order.paymentDetails.status}
                       </span>
                       </td>

                       <td>
                          {new Date(order.createdAt).toLocaleDateString([],{
                            hour:'2-digit',
                            minute:'2-digit'
                          })}
                       </td>

                     </tr>
                   ))}
                  </tbody>
                </table>
              </div>


            
          </div>
        </div>
      </div>
  )
}

export default DashBoard;