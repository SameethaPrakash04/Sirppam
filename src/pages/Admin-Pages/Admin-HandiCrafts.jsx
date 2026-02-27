import AdminNav from "./Admin-Nav";
import { useState,useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Admin_HandiCrafts() {

  const[handicrafts,setHandicrafts]=useState([])
  const[allHandicrafts,setAllHandicrafts]=useState([])

  useEffect(()=>{
    axios.get("http://localhost:5000/handicrafts")
    .then((res)=>{
      setHandicrafts(res.data)
      setAllHandicrafts(res.data)
    })
  },[])

  function categoriesData(value) {
       if (value === "all") {
        setHandicrafts(allHandicrafts); 
        } 
        else {
        const filtered = allHandicrafts.filter(
            (data) => data.categories === value
        );
        setHandicrafts(filtered);
      }
    }

  function deleteData(id){
  axios.delete(`http://localhost:5000/handicrafts/${id}`)
  .then(() => {

    const updatedData = allHandicrafts.filter(
      (item) => item.id !== id
    );

    setAllHandicrafts(updatedData);
    setHandicrafts(updatedData);

  })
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
                  HandiCrafts
                </h1>
                <div className="col-md-4 mt-5">
                  <select
                    onChange={(e) => categoriesData(e.target.value)}
                    defaultValue="All"
                    className="form-select mb-5"
                  >
                    <option value="all">All</option>
                    <option value="wooden">Wooden HandiCrafts</option>
                    <option value="clay">Clay HandiCrafts</option>
                   
                  </select>
                </div>
              </div>
              <table className="table" border={1} cellPadding="20">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Title</th>
                    <th>Categories</th>
                    <th>Price</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {
                  
                    handicrafts.map((data) => {
                    return (
                      <tr key={data.id}>
                        <td>
                          <img src={data.imgPath} alt="" width="50px" height="50px"/>
                        </td>
                        <td>{data.id}</td>
                        <td>{data.name}</td>
                        <td>{data.title}</td>
                        <td>{data.categories}</td>
                        <td>{data.prices}</td>
                        <td>{data.rating}</td>
                        <td>
                          <button
                            className="btn btn-warning p-2"
                            onClick={() => deleteData(data.id)}
                          >
                            Delete
                          </button></td>
                          <td><Link to={`/admin-editItem/${data.name}/${data.id}`} className="btn btn-warning me-3">Edit</Link></td>
                      </tr>
                    );
                  }) }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
