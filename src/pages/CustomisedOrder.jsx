import { useEffect, useState } from "react";
import Footer from "../component/Footer";
import axios from "axios";

export default function CustomisedOrder(){
    const[user,setUser] =useState({})

    // useEffect(()=>{
    //   axios.get(`http://localhost:5000/order`)
    //   .then((res)=>{
    //     const existingData=res.data
    //   })
    // },[])

    function handleChange(e){
        setUser({
            ...user,[e.target.name]:e.target.value
        })
    }

    function SubmitForm(e){
        e.preventDefault(e)
        console.log(user)

        axios.post(`http://localhost:5000/order`,user)
        .then((res)=>{
          console.log(res.data)
          setUser(user)
          alert("Your form has been submitted Successfully....!")
        })
    }
    return(
        <>
        <div className="container py-5">
       <div className="row justify-content-center">
        <div className="col-md-8">

      <div className="card shadow p-4">
        <h3 className="text-center mb-4">Custom Order Form</h3>

        <form onSubmit={SubmitForm}>

          {/* Name */}
          <div className="mb-3">
            <input
              type="text"
              placeholder="Enter your Name"
              className="form-control"
              name="name"
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div className="mb-3">
            <input
              type="text"
              placeholder="Enter your Phone Number"
              className="form-control"
              name="phone"
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <input
              type="email"
              placeholder="Enter your Email"
              className="form-control"
              name="email"
              onChange={handleChange}
              required
            />
          </div>

          {/* Address */}
          <div className="mb-3">
            <textarea
              placeholder="Enter your Address"
              className="form-control"
              name="address"
              rows="3"
              onChange={handleChange}
              required
            ></textarea>
          </div>

          {/* Category + Size (Side by Side) */}
          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Select Category</label>
              <select
                className="form-select"
                name="category"
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Sculptures">Sculptures</option>
                <option value="Paintings">Paintings</option>
                <option value="Handicrafts">Handicrafts</option>
                <option value="Home Decor">Home Decor</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Select Size</label>
              <select
                className="form-select"
                name="size"
                onChange={handleChange}
                required
              >
                <option value="">Choose...</option>
                <option value="2 feet">2 feet</option>
                <option value="2.5 feet">2.5 feet</option>
                <option value="3 feet">3 feet</option>
                <option value="4 feet">4 feet</option>
              </select>
            </div>

          </div>

          {/* Description */}
          <div className="mb-3">
            <textarea
              placeholder="Enter Description"
              className="form-control"
              name="description"
              rows="3"
              onChange={handleChange}
              required
            ></textarea>
          </div>

          {/* Delivery Date */}
          <div className="mb-4">
            <label className="form-label">Expected Delivery Date</label>
            <input
              type="date"
              className="form-control"
              name="deliveryDate"
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit Button */}
          <div className="d-grid">
            <button type="submit" className="btn btn-warning">
              Submit Order
            </button>
          </div>

        </form>
      </div>

    </div>
  </div>
</div>
        <Footer/>
        </>
    )
}