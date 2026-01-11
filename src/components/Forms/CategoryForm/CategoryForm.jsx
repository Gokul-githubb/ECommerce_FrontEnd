import React, { useContext, useEffect, useState } from 'react'
import './CategoryForm.css';    
import { assets } from '../../../assets/assets';
import { addCategory } from '../../../Service/CategoryService';
import { AppContext } from '../../../context/AppContext';
import {toast} from 'react-hot-toast';
const CategoryForm = () => {

    const {setCategories,categories}=useContext(AppContext);
    const [loading,setLoading]=useState(false);
    const [image,setImage]=useState(false);
    const [data,setData]=useState({
        name:"",
        description:"",
        bgColor:"#2c2c2c",
    })

    useEffect((
        ()=>{
            /*console.log(data);*/
        }
    ),[data]);

    const OnChangehandler=(e)=>{
        const name=e.target.name;
        const value=e.target.value;
        setData((prevdata)=>({...prevdata,[name]:value}))
    }

    const onSubmithandler= async (e)=>{
        e.preventDefault();
        if(!image){
            toast.error("Select Image for Category");
            return;
        }
        setLoading(true);
        const formData=new FormData();
        formData.append("category",JSON.stringify(data));
        formData.append("file",image);
        try{
            const response=await addCategory(formData);
            if(response.status===201){
                setCategories([...categories,response.data]);
                toast.success('Category Added Successfully');
                setData({
                    name: "",
                    description: "",
                    bgColor: "#2c2c2c",
                });
                setImage(false);
            }
        }
        catch(err){
            console.error(err);
            toast.error("Error Adding Category");
        }
        finally{
            setLoading(false);
        }
    }
    return (
        <div className="mx-2 mt-2">
            <h4 className='category-heading'>Add Category</h4>
            <div className="row">
                <div className="col-12 ">
                <div className="card form-container">
                    <div className="card-body">
                        <form onSubmit={onSubmithandler}>
                            <div className='mb-3'>
                                <label htmlFor="image" className='form-label'>
                                    <img src={image?URL.createObjectURL(image):assets.upload} alt="" width={48} />
                                </label>
                                <input type='file' name='image' id='image' className='form-control' hidden onChange={(e)=>setImage(e.target.files[0])}/>
                            </div>
                            <div className='mb-3'>
                                <label htmlFor="name" className='form-label'>
                                    Name
                                </label>
                                <input type='text' name='name' id='name' className='form-control' placeholder='Category Name' onChange={OnChangehandler} value={data.name} required/>
                            </div>

                            <div className='mb-3'>
                                <label htmlFor="description" className='form-label'>
                                    Description
                                </label>
                                <textarea rows="5" name='description' id='description' className='form-control ' placeholder='Write Content here...' 
                                onChange={OnChangehandler} value={data.description}/>
                            </div>

                            <div className='mb-3'>
                                <label htmlFor="bgColor" className='form-label'>
                                    Background Color
                                </label>
                                <input type='color' name='bgColor' id='bgColor' className='form-control form-control-color' placeholder='#ffffff'
                                onChange={OnChangehandler} value={data.bgColor} required/>
                            </div>

                            <button type='submit' className='btn btn-primary w-100' disabled={loading}>{loading?"Loading":"Submit"}</button>     
                        </form>

                    </div>

                </div>
            </div>
            </div>
        </div>
    )
}

export default CategoryForm;