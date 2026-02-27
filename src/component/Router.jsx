import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import CartPage from "../pages/CartPage";
import LoginPage from "../pages/LoginPage";
import logo from "../assets/image/logo.png";
import SculpturesPage from "../pages/SulpturesPage";
import PaintingPage from "../pages/PaintingPage";
import HandiCraftsPage from "../pages/HandiCraftsPages";
import HomeDecorPage from "../pages/HomeDecorPage";
import CustomisedOrder from "../pages/CustomisedOrder";
import SignUpPage from "../pages/SigninPage";
import AdminDashBoard from "../pages/Admin-DashBoard";
import Admin_Order from "../pages/Admin-Pages/Admin-CustomiszedOrder";
import Admin_HandiCrafts from "../pages/Admin-Pages/Admin-HandiCrafts";
import Admin_HomeDecor from "../pages/Admin-Pages/Admin-HomeDecor";
import Admin_Painting from "../pages/Admin-Pages/Admin-Painting";
import Admin_Sculptures from "../pages/Admin-Pages/Admin-Sculptures";
import Admin_AddItem from "../pages/Admin-Pages/Admin-AddItem";
import Admin_EditItem from "../pages/Admin-Pages/Admin-EditItem";
import { useState } from "react";
import HomeAbout from "./HomeAbout";


export default function RouterComponent() {

   const mynav= useNavigate()

  const[loggedUser,setLoggedUser]=useState(()=>{
    const exsitingUser= sessionStorage.getItem("LoggedUser")
    return exsitingUser?JSON.parse(exsitingUser):null
  })

  const isLoggedUser=loggedUser!==null ? true :false

  function handleLogout(){
    sessionStorage.removeItem("LoggedUser");
    setLoggedUser(null);
    mynav('/')
  }

  return (
    <>
      
        <nav className="navbar navbar-expand-lg navbar-light bg-light p-2">
          <div className="container-fluid">
            <Link className="navbar-brand fw-bold" to="/"><img src={logo}  alt="Sirppam Logo"  width="60"  height="50" className="me-2" />SIRPPAM</Link>
           

            <div className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link" to="/"> Home</Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/about">About</Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/contact">Contact</Link>
                </li>

                <li className="nav-item me-3">
                  <Link className="nav-link" to="/cart"><i className="fa-solid fa-cart-shopping"></i></Link>
                </li>
              </ul>
                 {
                  (!isLoggedUser)? <Link className="btn btn-warning " to="/login">login</Link> :
                  <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
                 }
            </div>

          </div>
        </nav>
        
        <Routes>

          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage/>} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/cart" element={<CartPage/>} />
          <Route path="/login" element={<LoginPage setLoggedUser={setLoggedUser}/>}/>
          <Route path="/sculptures" element={<SculpturesPage/>}/>
          <Route path="/painting" element={<PaintingPage/>}/>
          <Route path="/handiCrafts" element={<HandiCraftsPage/>}/>
          <Route path="/homeDecor" element={<HomeDecorPage/>}/>
          <Route path="/customisedOrder" element={<CustomisedOrder/>}/>
          <Route path="/signup" element={<SignUpPage/>}/>


          <Route path="/admin-dashboard" element={<AdminDashBoard/>}/>
          <Route path="/admin-customisedOrder" element={<Admin_Order/>}/>
          <Route path="/admin-handicrafts" element={<Admin_HandiCrafts/>}/>
          <Route path="/admin-homeDecor" element={<Admin_HomeDecor/>}/>
          <Route path="/admin-painting" element={<Admin_Painting/>}/>
          <Route path="/admin-sculptures" element={<Admin_Sculptures/>}/>

          <Route path="/admin-addItem" element={<Admin_AddItem/>}/>
          <Route path="/admin-editItem/:type/:id" element={<Admin_EditItem/>}/>
        </Routes>


      
    </>
  );
}
