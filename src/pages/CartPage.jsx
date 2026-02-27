import { useEffect, useState } from "react";
import Footer from "../component/Footer";
import { FaStar, FaTrash } from "react-icons/fa";

export default function CartPage(){

    const[cartItem,setCartItem]=useState([])

     useEffect(() => {
        const storedData = JSON.parse(localStorage.getItem("CartItem"));
        console.log(storedData)

        if (storedData) {
            setCartItem(Array.isArray(storedData) ? storedData : [storedData]);
        }
    }, []);

    function deleteCartItem(id){
        const deleteRemaining=cartItem.filter((item)=>item.id!==id)
        localStorage.setItem("CartItem",JSON.stringify(deleteRemaining))
        setCartItem(deleteRemaining)
    }

   
    console.log(cartItem)
     return (
        <>
        <div className="container py-5">
            <h2 className="mb-4 fw-bold">My Cart</h2>
            {
            cartItem.map((item) => {
                return <>
                <div key={item.id} className="card mb-3 shadow-sm">
                    <div className="row g-0 align-items-center">

                        <div className="col-md-3">
                            <img
                                src={item.imgPath}
                                alt={item.title}
                                className="img-fluid rounded-start"
                                style={{ height: "150px", objectFit: "cover", width: "100%" }}
                            />
                        </div>

                        {/* 📦 Content */}
                        <div className="col-md-6">
                            <div className="card-body">
                                <h5 className="card-title fw-semibold">
                                    {item.title}
                                </h5>

                                <p className="text-warning mb-1">
                                    <FaStar /> {item.rating}
                                </p>

                                <h6 className="text-success fw-bold">
                                    ₹ {item.prices}
                                </h6>
                            </div>
                        </div>

                        {/* 🗑 Delete Button */}
                        <div className="col-md-3 text-center">
                            <button className="btn btn-outline-danger" onClick={()=>{
                                deleteCartItem(item.id)
                            }}>
                                <FaTrash /> Remove
                            </button>
                        </div>

                    </div>
                </div>
                </>
            })}

        </div>

        <Footer/>
        </>
    );
}