import { useState,useEffect } from "react";
import AdminNav from "./Admin-Nav";
import axios from "axios";

export default function Admin_Order() {
  const [order, setOrder] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/order`).then((res) => setOrder(res.data));
  }, []);

  function deleteOrder(id){
    axios.delete(`http://localhost:5000/order/${id}`)
    .then(res=>{
        const totalData=res.data
        let id=totalData.id
        const filterData=order.filter((data)=>data.id !== id)
        setOrder(filterData)
    }
    )
  }
  return (
    <>
      <div className="container-fluid vh-100">
        <div className="row">
          <AdminNav />

          <div className="col-10 p-3">
            <div className="container-fluid">
              <div>
                <h1 className="text-center text-uppercase mt-3 text-warning">
                  Customised Order
                </h1>

                <div>
                  {
                    <div className="row">
                      {order.map((data) => (
                        <div className="col-md-4 mb-4">
                          <div className="card h-100 mt-4">
                            <div className="card-body">
                              <h5 className="card-title">
                                Category: {data.categories}
                              </h5>

                              <h6 className="card-subtitle mb-2 text-muted">
                                Name: {data.name}
                              </h6>

                              <p className="card-text">
                                Description: {data.description}
                              </p>

                              <p className="mb-">
                                <strong>Size:</strong> {data.size}
                              </p>

                              <p className="mb-1">
                                <strong>Phone:</strong> {data.phone}
                              </p>

                              <p className="mb-1">
                                <strong>Email:</strong> {data.email}
                              </p>

                              <div className="d-flex justify-content-between">
                                <button
                                  className="btn btn-danger btn-sm"
                                  onClick={() => {
                                    deleteOrder(data.id);
                                  }}
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
