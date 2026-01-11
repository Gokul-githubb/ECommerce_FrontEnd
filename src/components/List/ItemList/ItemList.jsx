import React, { useContext,useState } from 'react'
import { AppContext } from '../../../context/AppContext';
import { deleteItem } from '../../../Service/ItemService';
import {toast} from 'react-hot-toast';
import './ItemList.css';

const ItemList = () => {

  const[searchItem,setSearchItem]=useState("");
  const{items,setItems}=useContext(AppContext);

  const filteredItems=items.filter(item=>item.name.toLowerCase().includes(searchItem.toLowerCase()));

  const deleteItemById= async (itemId)=>{
     try{
        const response=await deleteItem(itemId);
        if(response.status==204){
          const updatedItems=items.filter((item)=>item.itemId!==itemId);
          setItems(updatedItems);
          toast.success("Item Deleted");
        }
        else{
          toast.error("Unable to delete Item");
        }
     }catch(err){
       toast.error("Unable to delete Item");
       console.log(err);
     }

  }
  return (
    <div className="item-list-container" style={{height:'100vh',overflowX:'hidden'}}>
      <div className="row pe-2">
        <div className="input-group mb-3">
          <input type='text' name='keyword' id='keyword' placeholder='Search Item by Keyword' className='form-control'
           onChange={(e)=>setSearchItem(e.target.value)} value={searchItem}/> 
          <span className='input-group-text bg-warning'><i className="bi bi-search"></i></span> 
        </div>
      </div>
      <div className="row g-3 pe-2">
        {filteredItems.map((item,index)=>(
         <div className="col-12" key={index}>
            <div className="card p-3 bg-dark">
              <div className="d-flex align-items-center gap-2">
                <div  style={{marginRight:'10px'}}>
                  <img className="item-image" src={item.imgURL} alt={item.name} />
                </div>
                <div className="flex-grow-1 justify-content-start">
                    <h6 className="mb-1 text-white">{item.name}</h6>
                    <p className="mb-1  text-dark badge rounded-pill text-bg-light">{item.categoryName}</p>
                </div>
                <div className='d-flex align-items-center gap-3'>
                  <span className="mb-0 me-6 text-block badge rounded-pill text-bg-warning">
                    &#8377;{item.price}
                  </span>
             
                <button className="btn btn-danger btn-sm" onClick={()=>deleteItemById(item.itemId)}><i className="bi bi-trash"></i></button>
                </div>
              </div>
         </div>
         </div>
        ))}
       </div>
    </div>
  )
}

export default ItemList;