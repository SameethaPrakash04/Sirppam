import { useState,useEffect } from "react";
import AdminDashBoard from "../Admin-DashBoard";
import AdminNav from "./Admin-Nav";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Admin_HomeDecor() {

    const[decor,setDecor]=useState([]);
    const[allDecor,setAllDecor]=useState([]);

    useEffect(()=>{
    axios.get("http://localhost:5000/homedecor")
    .then((res)=>{
      setDecor(res.data)
      setAllDecor(res.data)
    })
  },[])

  function categoriesData(value) {
       if (value === "all") {
        setDecor(allDecor); 
        } 
        else {
        const filtered = allDecor.filter(
            (data) => data.categories === value
        );
        setDecor(filtered);
      }
    }

  function deleteData(id){
  axios.delete(`http://localhost:5000/homedecor/${id}`)
  .then(() => {
    const updatedData = allDecor.filter(
      (item) => item.id !== id
    );

    setAllDecor(updatedData);
    setDecor(updatedData);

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
                  Home Decor
                </h1>
                <div className="col-md-4 mt-5">
                  <select
                    onChange={(e) => categoriesData(e.target.value)}
                    defaultValue="all"
                    className="form-select mb-5"
                  >
                    <option value="all">All</option>
                    <option value="clay">Clay/Terracotta Handicarafts </option>
                    <option value="home-decor">Home-Decor</option>
                    <option value="gift-sculptures">Gift-Sculptures</option>
                     <option value="acrylic">Acrylic Home_decor Painting</option>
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
                  decor.map((data) => {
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
                          </button>
                        </td>
                        <td><Link to={`/admin-editItem/${data.name}/${data.id} `} className="btn btn-warning me-3">Edit</Link></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
