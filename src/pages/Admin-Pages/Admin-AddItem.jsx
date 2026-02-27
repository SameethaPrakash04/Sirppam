import { useState } from "react";
import AdminNav from "./Admin-Nav";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Admin_AddItem() {

    const[item,setItem]=useState({})

    function handleChange(e){
        setItem({
            ...item,[e.target.name]:e.target.value
        })
        //console.log(item)
    }


    function addItem(e){
        e.preventDefault()
        //console.log("Answer: ", item)

       const categories = item.name

       if(categories === "sculptures"){
         axios.post(`http://localhost:5000/sculptures`,item)
         .then((res)=>setItem(res.data))
         alert("successsfully Added.....!")
       }
       else if(categories ===  "painting"){
         axios.post(`http://localhost:5000/painting`,item)
         .then((res)=>setItem(res.data))
         alert("successsfully Added.....!")
       } 
       else if(categories ===  "homedecor"){
         axios.post(`http://localhost:5000/homedecor`,item)
         .then((res)=>setItem(res.data))
         alert("successsfully Added.....!")
       } 
       else if(categories ===  "handicrafts"){
         axios.post(`http://localhost:5000/handicrafts`,item)
         .then((res)=>setItem(res.data))
         alert("successsfully Added.....!")
       }
       else{
         alert("Cannot find your Product-Item , Choose proper Product-Item....")
       }  

       setItem(e.target.reset())
    }

  return (
    <>
      <div className="container-fluid vh-100">
        <div className="row">
          <AdminNav />
          <div className="col-10 p-3">

            <div className="container mt-5 d-flex justify-content-center align-items-center mb-5">
              <div className="card p-4 shadow  w-75">
                <h3 className="text-center text-warning mb-4">Add Item</h3>

                <form onSubmit={addItem}>
                  {/* ID */}
                  <div className="mb-3">
                    <label className="form-label">ID</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter ID"
                      onChange={handleChange}
                      name="id"
                    />
                  </div>

                  {/* Name */}
                  <div className="mb-3">
                    <label className="form-label">Product Type</label>
                    <select className="form-select" onChange={handleChange} name="name">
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
                    />
                  </div>

                  {/* Categories */}
                  <div className="mb-3">
                    <label className="form-label">Categories</label>
                    <select className="form-select" onChange={handleChange} name="categories">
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
                    />
                  </div>

                  {/* Button */}
                  <div className="text-center">
                    <button type="submit" className="btn btn-warning px-4">
                      Add Item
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
