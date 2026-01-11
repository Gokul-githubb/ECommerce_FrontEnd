import React, { useEffect ,useState} from 'react'
import './ManageUser.css';
import UserForm from '../../Forms/UserForm/UserForm';
import UserList from '../../List/UserList/UserList';
import { fetchUser } from '../../../Service/UserService';
import toast from 'react-hot-toast';
const ManageUser = () => {

   const [users,setUsers]=useState([]);
   const [loading,setLoading]=useState(false);
   
   useEffect(()=>{
    async function loadUsers() {
      try{
        setLoading(true);
         const response=await fetchUser();
         setUsers(response.data);
      }catch(err){
        console.log(err);
        toast.error("Unable to Fetch Users ");   
      }finally{
        setLoading(false);
      }
    }
    loadUsers();

   },[])
  return (
    <div className="user-container text-light">
        <div className="left-column">
            <UserForm setUsers={setUsers}/>
        </div>
        <div className="right-column">
            <UserList users={users} setUsers={setUsers} />
        </div>
    </div>
  )
}

export default ManageUser;