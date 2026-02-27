import axios from "axios";
import { useEffect, useState } from "react";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import Footer from "../component/Footer";


export default function HomeDecorPage() {

    const [category, setCategory] = useState([]);
    const [allCategory, setAllCategory] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5000/homedecor")
        .then(res=>{
            setCategory(res.data)
            setAllCategory(res.data)
        })
    },[])
    
    function categoriesData(value) {
       if (value === "all") {
        setCategory(allCategory); // show all items
        } 
      else {
        const filtered = allCategory.filter(
            (data) => data.categories === value
        );
        setCategory(filtered);
       }
    }

    const data=JSON.parse(localStorage.getItem("CartItem"))
    let cartArr=(data)?data:[]
    function addItemToCart(id){
        axios.get(`http://localhost:5000/homedecor/${id}`)
        .then((res)=>{
            let data=res.data
            cartArr.push(data)
            localStorage.setItem("CartItem",JSON.stringify(cartArr))
        })
    }

    return (
        <>
         <div className="container py-5">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-uppercase">HandCrafts</h2>

                <select className="form-select w-25" onChange={(e) => categoriesData(e.target.value)} defaultValue="all">
                    <option value="all">All</option>
                    <option value="clay">Clay/Terracotta Handicarafts </option>
                    <option value="home-decor">Home-Decor</option>
                    <option value="gift-sculptures">Gift-Sculptures</option>
                    <option value="acrylic">Acrylic Home_decor Painting</option>
                </select>
            </div>

            <div className="row g-4">
                {
                category.map(item => (
                    <div className="col-md-4 col-lg-3" key={item.id}>
                        <div className="card h-100 shadow-sm  sculpture-card">

                            <img  src={item.imgPath}  className="card-img-top"  alt={item.title}  style={{ height: "200px", objectFit: "cover" }}/>

                            <div className="card-body d-flex flex-column justify-content-between ">

                                <div>
                                    <h5 className="card-title fw-semibold">{item.title}</h5>
                                    <div className="text-warning mb-2"><FaStar /> {item.rating}</div>
                                    <h6 className="fw-bold text-success">
                                        ₹ {item.prices}
                                    </h6>
                                </div>

                               
                                <button className="btn btn-warning mt-3 w-100 d-flex justify-content-center align-items-center gap-2" onClick={()=>{
                                    addItemToCart(item.id)
                                }}>
                                    <FaShoppingCart />
                                    Add to Cart
                                </button>

                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>

        <Footer/>

    </>
    );
}






// import Footer from "../component/Footer";

// export default function HomeDecorPage(){
//     return(
//         <>
//         <h1>decor page</h1>
//         <Footer/>
//         </>
//     )
// }