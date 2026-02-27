import { Link } from "react-router-dom"

export default function AdminNav(){
    return(
        <>
         <div className="col-2 vh-100 bg-light border-end shadow-sm ">
            <ul className="nav flex-column p-3 mt-4">
                 <li className="nav-item mb-3">
                    <Link to="/admin-dashboard"   className="nav-link rounded text-dark">DashBoard</Link>
                </li>
                <li className="nav-item mb-3">
                    <Link to="/admin-sculptures"   className="nav-link rounded text-dark">Sculptures</Link>
                </li>
                <li className="nav-item mb-3">
                    <Link to="/admin-painting"   className="nav-link rounded text-dark">Painting</Link>
                </li>
                <li className="nav-item mb-3">
                    <Link to="/admin-handicrafts"  className="nav-link rounded text-dark">HandiCrafts</Link>
                </li>
                <li className="nav-item mb-3">
                    <Link to="/admin-homeDecor"   className="nav-link rounded text-dark">HomeDecor</Link>
                </li>
                <li className="nav-item mb-3">
                    <Link to="/admin-customisedOrder"   className="nav-link rounded text-dark">Customised-Order</Link>
                </li>
            </ul>
        </div>
        </>
    )
}