import { useEffect, useState } from "react";
import AdminNav from "./Admin-Nav";
import axios from "axios";
import { data, Link, useParams } from "react-router-dom";
export default function Admin_Sculptures(){

    const[allSculptures,setAllSculptures] =useState([])
    const[sculptures,setSculptures] = useState([]);

    useEffect(()=>{
    axios.get("http://localhost:5000/sculptures")
    .then(res=>{
        setAllSculptures(res.data)
        setSculptures(res.data)
     })
    },[])

   
     // categories to get the data....
    function categoriesData(value) {
       if (value === "all") {
        setSculptures(allSculptures); // show all items
        } 
        else {
        const filtered = allSculptures.filter(
            (data) => data.categories === value
        );
        setSculptures(filtered);
       }
    }

    // to delete the item
    function deleteData(id){
    axios.delete(`http://localhost:5000/sculptures/${id}`)
    .then(()=>{
        const updatedData = allSculptures.filter((d)=> d.id !== id);
        setAllSculptures(updatedData);
        setSculptures(updatedData);
    })
}



    return(
        <>
        <div className="container-fluid vh-100">
        
                    <div className="row">
                        <AdminNav/>
                        <div className="col-10 p-3">
                            <div className="container-fluid">
                                <div>
                                    <h1 className="text-center text-uppercase mt-3 text-warning">Sculptures</h1>
                                    <div className="col-md-4 mt-5">
                                        <select onChange={(e) => categoriesData(e.target.value)} defaultValue="All" className="form-select mb-5" >
                                           <option value="all">All</option>
                                           <option value="religious">Religious</option>
                                           <option value="home-decor">Home-Decor</option>
                                           <option value="gift-sculptures">Gift-Sculptures</option>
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
                                            sculptures.map((data)=>{
                                                return(
                                                
                                                    <tr key={data.id}>
                                                        <td><img src={data.imgPath} alt="" width="50px" height="50px"/></td>
                                                        <td>{data.id}</td>
                                                        <td>{data.name}</td>
                                                        <td>{data.title}</td>
                                                        <td>{data.categories}</td>
                                                        <td>{data.prices}</td>
                                                        <td>{data.rating}</td>
                                                        <td><button className="btn btn-warning p-2"  onClick={()=>
                                                            deleteData(data.id)}>Delete</button></td>
                                                        <td><Link to={`/admin-editItem/${data.name}/${data.id} `} className="btn btn-warning me-3">Edit</Link></td>
                                                    </tr>
                                                )
                                            })
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
        </>
    )
}