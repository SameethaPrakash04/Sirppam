import { useState } from "react"
import Footer from "../component/Footer"

export default function ContactPage(){

    const[user,setUser]=useState({})

     function handleChange(e){
        setUser({
            ...user,[e.target.name]:e.target.value
        })
        //console.log(user)
     }

    function handleForm(e){
        e.preventDefault()
        console.log(user)
    }

      return (
        <>
        <div className="container py-5">

     
      <div className="text-center mb-4">
        <h2 className="fw-bold">Contact Us</h2>
        <p className="text-muted">We would love to hear from you</p>
      </div>

     
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow p-4">
            
            <form onSubmit={handleForm}>

              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Enter your name" name="name" onChange={handleChange} required/>
              </div>

              <div className="mb-3">
                <input type="email" className="form-control" placeholder="Enter your email" name="email" onChange={handleChange} required
                />
              </div>

              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Enter your phone number" name="phone" onChange={handleChange}/>
              </div>

              <div className="mb-3">
                <textarea  className="form-control" rows="4" placeholder="Write your message..." name="description" onChange={handleChange} required></textarea>
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-warning"> Submit</button>
              </div>

            </form>

          </div>

        </div>
      </div>

    </div>

    <Footer/>
        </>
     

  
  );

}