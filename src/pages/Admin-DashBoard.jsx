import { Link } from "react-router-dom";
import AdminNav from "./Admin-Pages/Admin-Nav";

export default function AdminDashBoard() {
  return (
    <div className="container-fluid vh-100 bg-light">
      <div className="row vh-100">
       
        <AdminNav />

        {/* Main content */}
        <div className="col-10 p-4">

          {/* Dashboard header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold">Welcome, Admin!</h2>
            <div>
               <Link to="/admin-addItem" className="btn btn-warning me-3">New Item</Link>
            </div>
          </div>

          


          {/* Dashboard cards */}
          <div className="row g-4">
            <div className="col-md-3">
              <div className="card shadow-sm border-0 rounded">
                <div className="card-body text-center">
                  <h5 className="card-title">Sculptures</h5>
                  <p className="card-text display-6 fw-bold">12</p>
                  <Link to="/admin-sculptures" className="btn btn-outline-warning btn-sm">
                    View
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm border-0 rounded">
                <div className="card-body text-center">
                  <h5 className="card-title">Paintings</h5>
                  <p className="card-text display-6 fw-bold">6</p>
                  <Link to="/admin-painting" className="btn btn-outline-warning btn-sm">
                    View
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm border-0 rounded">
                <div className="card-body text-center">
                  <h5 className="card-title">HandiCrafts</h5>
                  <p className="card-text display-6 fw-bold">6</p>
                  <Link to="/admin-handicrafts" className="btn btn-outline-warning btn-sm">
                    View
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm border-0 rounded">
                <div className="card-body text-center">
                  <h5 className="card-title">Orders</h5>
                  <p className="card-text display-6 fw-bold">12</p>
                  <Link to="/admin-customisedOrder" className="btn btn-outline-warning btn-sm">
                    View
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Optional welcome message */}
          <div className="mt-5 p-4 bg-white shadow-sm rounded">
            <h4>Dashboard Overview</h4>
            <p>
              Here you can manage all your artworks, view customised orders, 
              and keep track of your inventory. Use the sidebar to navigate 
              between sections.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}