import { useEffect, useState } from "react";
import AdminNav from "./Admin-Nav";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Admin_Painting() {

  const[painting,setPainting]=useState([])
  const[allPainting,setAllPainting]=useState([])

  useEffect(()=>{
    axios.get("http://localhost:5000/painting")
    .then((res)=>{
      setPainting(res.data)
      setAllPainting(res.data)
    })
  },[])

  function categoriesData(value) {
       if (value === "all") {
        setPainting(allPainting); // show all items
        } 
        else {
        const filtered = allPainting.filter(
            (data) => data.categories === value
        );
        setPainting(filtered);
      }
    }

  function deleteData(id){
  axios.delete(`http://localhost:5000/painting/${id}`)
  .then(() => {

    const updatedData = allPainting.filter(
      (item) => item.id !== id
    );

    setAllPainting(updatedData);
    setPainting(updatedData);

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
                  Painting
                </h1>
                <div className="col-md-4 mt-5">
                  <select onChange={(e) => categoriesData(e.target.value)} defaultValue="all" className="form-select mb-5" >
                    <option value="all">All</option>
                    <option value="oil">Oil Painting</option>
                    <option value="acrylic">Acrylic Painting</option>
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
                  painting.map((data) => {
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
                          <button className="btn btn-warning p-2" onClick={() => deleteData(data.id)}>
                            Delete
                          </button>
                          </td>

                          <td><Link to={`/admin-editItem/${data.name}/${data.id} `} className="btn btn-warning me-3">Edit</Link></td>
              
                      </tr>
                    );
                  })
                   }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
