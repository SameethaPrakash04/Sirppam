import { useEffect, useState } from "react";
import AdminNav from "./Admin-Nav";
import { data, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function Admin_AddItem() {
    const[item,setItem]=useState({})

    const mynav=useNavigate()

    const {id , type}=useParams()

    function handleChange(e){
        setItem({
            ...item,[e.target.name]:e.target.value
        })
        
    }

    useEffect(()=>{
        axios.get(`http://localhost:5000/${type}/${id}`)
        .then((res)=>setItem(res.data))
    },[id,type])

    
    function editItem(e){
        e.preventDefault()

    axios.put(`http://localhost:5000/${type}/${id}`,item)
    .then(() => {
      alert("Successfully Updated ✅");
      mynav("/admin-dashboard");
    })
    .catch(err => {
      console.error(err);
      alert("Update Failed ❌");
    });
       
    }

  return (
    <>
      <div className="container-fluid vh-100">
        <div className="row">
          <AdminNav />
          <div className="col-10 p-3">

            <div className="container mt-5 d-flex justify-content-center align-items-center mb-5">
              <div className="card p-4 shadow  w-75">
                <h3 className="text-center text-warning mb-4">Edit Item</h3>

                <form onSubmit={editItem}>
                  {/* ID */}
                  <div className="mb-3">
                    <label className="form-label">ID</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter ID"
                      onChange={handleChange}
                      name="id"
                      value={item.id || ""}
                    />
                  </div>

                  {/* Name */}
                  <div className="mb-3">
                    <label className="form-label">Product Type</label>
                    <select className="form-select" onChange={handleChange} name="name" value={item.name || ""}>
                      <option value="">Select Type</option>
                      <option value="sculptures">Sculptures</option>
                      <option value="painting">Painting</option>
                      <option value="handicrafts">Handicrafts</option>
                      <option value="homedecor">Home-Decor</option>
                    </select>
                  </div>

                  {/* Title */}
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Title"
                      onChange={handleChange}
                      name="title"
                      value={item.title  || ""}
                    />
                  </div>

                  {/* Categories */}
                  <div className="mb-3">
                    <label className="form-label">Categories</label>
                    <select className="form-select" onChange={handleChange} name="categories" value={item.categories || ""}>
                      <option value="">Select Category</option>
                      <option value="religious">Religious</option>
                      <option value="home-decor">Home-Decor</option>
                      <option value="gift">Gift</option>
                      <option value="oil">Oil</option>
                      <option value="acrylic">Acrylic</option>
                      <option value="wooden">Wooden</option>
                      <option value="clay">Clay</option>
                    </select>
                  </div>

                  {/* Price */}
                  <div className="mb-3">
                    <label className="form-label">Price</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Enter Price"
                      onChange={handleChange}
                      name="prices"
                      value={item.prices || ""}
                    />
                  </div>

                  {/* Rating */}
                  <div className="mb-3">
                    <label className="form-label">Rating</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Rating (0-5)"
                      onChange={handleChange}
                      name="rating"
                      value={item.rating || ""}
                    />
                  </div>

                  {/* Image Path */}
                  <div className="mb-3">
                    <label className="form-label">Image URL</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Image URL"
                      onChange={handleChange}
                      name="imgPath"
                      value={item.imgPath || ""}
                    />
                  </div>

                  {/* Button */}
                  <div className="text-center">
                    <button type="submit" className="btn btn-warning px-4" onClick={()=>{
                        mynav('/admin-dashboard')
                    }}>
                      Submit 
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
