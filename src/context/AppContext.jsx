import React, { useEffect, useState } from "react";
import { createContext } from "react";
import { fetchCategory } from "../Service/CategoryService";
import { fetchItem } from "../Service/ItemService";

export const AppContext=createContext(null);

export const AppContextProvider=(props)=>{

    const[categories,setCategories]=useState([]);
    const[items,setItems]=useState([]);
    const[cartItems,setCartItems]=useState([]);

    const[auth,setAuth]=useState({
        token:"",
        role:""
    })

    const clearCart=()=>{
        setCartItems([]);
    }

    const addToCart=(item)=>{
        const existingItem=cartItems.find((cartItem)=>cartItem.name===item.name)
        if(existingItem){
            setCartItems(cartItems.map(cartItem=>cartItem.name==item.name?{...cartItem,quantity:cartItem.quantity+1}:cartItem));
        }
        else{
            setCartItems([...cartItems,{...item,quantity:1}]);
        }
    
    }

    const removeFromCart=(itemId)=>{
        setCartItems(cartItems.filter(cartItem=>cartItem.itemId!==itemId));

    }

    const updateQuantity=(itemId,newQuantity)=>{
        setCartItems(cartItems.map((item)=>item.itemId==itemId?{...item,quantity:newQuantity}:item));

    }


    useEffect(()=>{
        async function loadData() {
            if(localStorage.getItem("token") && localStorage.getItem("role")){
                setAuthData(
                    localStorage.getItem('token'),
                    localStorage.getItem('role')
                )
            }
            const categoryResponse=await fetchCategory();
            const itemResponse=await fetchItem();
            setCategories(categoryResponse.data);
            setItems(itemResponse.data)
        }
        loadData();
    },[])

    const setAuthData=(token,role)=>{
        setAuth({token,role});
    }

 const contextValue={
    categories,
    setCategories,
    auth,
    setAuthData,
    items,
    setItems,
    addToCart,
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart

}
return <AppContext.Provider value={contextValue}>
    {props.children}
</AppContext.Provider>
}