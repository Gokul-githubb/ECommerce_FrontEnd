import { AppContext } from '../../context/AppContext';
import { deleteOrder, latestOrders } from '../../Service/OrderService';
import './OrderHistory.css'
import React, { useState,useEffect, useContext } from 'react'
import {toast} from 'react-hot-toast';

const OrderHistory = () => {

    const[orders,setOrders]=useState([]);
    const[loading,setLoading]=useState(true);
    const {auth}=useContext(AppContext);

    useEffect(()=>{
        const fetchOrders=async()=>{
            try{
                const response=await latestOrders();
                setOrders(response.data);
            }
            catch(error){
                console.log(error);
            }
            finally{
                setLoading(false);
            }
        }
        fetchOrders();
    },[]);

    const isAdmin=auth.role==='ROLE_ADMIN';

    const formatItems=(items)=>{
        return items.map((item)=>`${item.name} x ${item.quantity}`).join(",");
    }

    const formatDate=(dateString)=>{
        const options={
            year:"numeric",
            month:"short",
            day:"numeric",
            hour:"2-digit",
            minute:"2-digit",
        }
        return new Date(dateString).toLocaleDateString('en-US',options);
    }

    const deleteOrderById=async(orderId)=>{
        try{
            await deleteOrder(orderId);
            setOrders(prevOrder=>prevOrder.filter(order=>order.orderId!==orderId))
            toast.success("Order Deleted Successfully");
        }catch(err){
            console.error(err);
            toast.error("Unable to Delete Order");
        }
    }

    if(loading){
       return  <div className="text-center py-4">Loading Orders...</div>
    }

    if(orders.length===0){
        return <div className="text-center py-4">No Orders Found..</div>
    }
  return (

    <div className="orders-history-container">
        {/*console.log(orders)*/}
        <h2 className="mb-2 text-light">All Orders</h2>
        <div className="table-responsive">
            <table className='table table-striped table-hover'>
                <thead className='table-dark'>
                    <tr>
                        <th>Order Id</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Payment</th>
                        <th>Status</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order=>(
                        <tr key={order.orderId}>
                            <td>{order.orderId}</td>
                            <td>{order.customerName} <br/>
                            <small className='text-muted'>{order.mobileNumber}</small>
                            </td>
                            <td>{formatItems(order.items)}</td>
                            <td>&#8377;{order.grandTotal}</td>
                            <td>{order.paymentMethod}</td>
                            <td>
                                <span className={`badge ${order.paymentDetails?.status==="COMPLETED"?"bg-success":"bg-warning text-dark"}`}> {"COMPLETED"}</span>
                            </td>
                            <td>{formatDate(order.createdAt)}</td>
                           { 
                           isAdmin && (
                            <td><button className="btn btn-danger btn-sm" onClick={()=>deleteOrderById(order.orderId)}><i className="bi bi-trash"></i></button></td>
                           )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default OrderHistory;