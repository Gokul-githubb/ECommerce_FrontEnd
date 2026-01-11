import React, { useState } from 'react'
import { deleteUser } from '../../../Service/UserService';
import toast from 'react-hot-toast';

const UserList = ({users,setUsers}) => {
  const [searchTerm,setSearchTerm]=useState("");

  const filteredUsers=users.filter(user=>user.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const deleteByUserId=async (userId)=>{
      try{
        await deleteUser(userId);
        setUsers((prevUser)=>prevUser.filter(user=>user.userId!==userId));
        toast.success("User Deleted Successfully");
      }
      catch(err){
        console.error(err);
        toast.error("Unable to Delete User");
      }
  }
  const formatRole=(role)=>{
     return "( "+role.replace("ROLE_","").toLowerCase().replace(/^w/,c=>c.toUpperCase())+" )";
  }

  return (
    <div className="user-list-container" style={{height:'100vh',overflowX:'hidden'}}>
      <div className="row pe-2">
        <div className="input-group mb-3">
          <input type='text' name='keyword' id='keyword' placeholder='Search by Name' className='form-control'
           onChange={(e)=>setSearchTerm(e.target.value)} value={searchTerm}/> 
          <span className='input-group-text bg-warning'><i className="bi bi-search"></i></span> 
        </div>
      </div>
      <div className="row g-3 pe-2">
        {filteredUsers.map((user,index)=>(
         <div key={index} className='col-12'> 
          <div  className="card p-3 bg-dark">
            <div className="d-flex align-items-center">
              <div className="flex-grow-1">
                <div className='d-flex gap-2'>
                  
                <h5 className='mb-1 text-white'>{user.name}</h5>
                <h6 className='mt-1 text-white'>{formatRole(user.role).toUpperCase()}</h6>
                </div>
                <p className="mb-0 text-white">{user.email}</p>
              </div>
              <button className="btn btn-danger btn-sm" onClick={()=>deleteByUserId(user.userId)}>
                <i className='bi bi-trash'></i>
              </button>
            </div>
            

          </div>
         </div>
        ))}
       </div>
    </div>
  )
}

export default UserList;