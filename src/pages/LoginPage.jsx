import axios from "axios";
import { useState } from "react";
import { useNavigate ,Link} from "react-router-dom";


export default function LoginPage(props) {

  const [user, setUser] = useState({});

  const mynav=useNavigate()

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
   

    axios.get(`http://localhost:5000/users/${user.id}`)
    .then((res)=>{
      const user = res.data

      if(user.role === "admin"){
        const data={
          id: user.id,
          email: user.email,
          phone: user.phone
        }
        sessionStorage.setItem("LoggerUser",JSON.stringify(data))
        props.setLoggedUser(user);
        mynav('/admin-dashboard')

      }
      else{
        const data={
          id: user.id,
          email: user.email,
          phone: user.phone
        }

        sessionStorage.setItem("LoggerUser",JSON.stringify(data))
        props.setLoggedUser(user);
        mynav('/')
      }

    })
    e.target.reset();
  }

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">Login</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input type="text" className="form-control" placeholder="Enter Username" name="id" onChange={handleChange} required />
          </div>

          <div className="mb-4">
            <input type="password" className="form-control" placeholder="Enter Password"  name="password" onChange={handleChange} required/>
          </div>

          <div className="d-flex justify-content-around">
            <button type="submit" className="btn btn-warning px-4" onClick={()=>mynav("/admin-dashboard")}>Login</button>
            <button type="button" className="btn btn-warning px-4" onClick={() => mynav("/")}> Cancel</button>
            <Link to="/signup">Create Account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
