import React, { useContext, useState } from 'react'
import { AppContext } from '../../../context/AppContext';
import './CategoryList.css';
import { deleteCategory } from '../../../Service/CategoryService';
import toast from 'react-hot-toast';
const CategoryList = () => {

  const {categories,setCategories}=useContext(AppContext);
  const [searchItem,setSearchItem]=useState('');

  const filteredCategories=categories.filter(category=> category.name.toLowerCase().includes(searchItem.toLowerCase()));

  const deleteCategoryId=async (categoryId)=>{
      try{
          const response=await deleteCategory(categoryId);
          if(response.status===204){
              const updatedCategories=categories.filter(category=>category.categoryId!==categoryId);
              setCategories(updatedCategories);
              toast.success("Category Deleted");
          }
          else{
              toast.error("Unable to Delete Category");
          }
      }
      catch(err){
        console.log(err); 

      }
  }
  return (
    <div className="category-list-container" style={{height:'100vh',overflowX:'hidden'}}>
      <div className="row pe-2">
        <div className="input-group mb-3">
          <input type='text' name='keyword' id='keyword' placeholder='Search by Keyword' className='form-control'
           onChange={(e)=>setSearchItem(e.target.value)} value={searchItem}/> 
          <span className='input-group-text bg-warning'><i className="bi bi-search"></i></span> 
        </div>
      </div>
      <div className="row g-3 pe-2">
        {filteredCategories.map((category,index)=>(
         <div key={index} className='col-12'> 
          <div  className="card p-3" style={{backgroundColor:category.bgColor}}>
           {/* {console.log(category.bgColor)}*/}
              <div className="d-flex align-items-center">
                <div  style={{marginRight:'15px'}}>
                  {/*{console.log(category.imgURL)}*/}
                  <img src={category.imgURL} alt={category.name} className='category-image'/>
                </div>
                <div className="flex-grow-1">
                  <h5 className="mb-1 text-white">{category.name}</h5>
                  <p className='mb-0 text-white fw-bold text-decoration-none'>{category.items} Items</p>
                </div>
                <div>
                  <button className='btn btn-danger btn-sm' onClick={()=>deleteCategoryId(category.categoryId)}><i className="bi bi-trash"></i></button>
                  </div>
              </div>

          </div>
         </div>
        ))}
       </div>
    </div>
  )
}

export default CategoryList;