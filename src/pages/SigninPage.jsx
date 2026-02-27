import { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

export default function SignUpPage() {

  const [user, setUser] = useState({
    role:"user"
  });

  const mynav = useNavigate();

  const[status,setStatus]=useState(null);

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function signUpForm(e) {
    e.preventDefault();

    let existingUser=[];
    axios.get("http://localhost:5000/users")
      .then((res) => {
        existingUser = res.data
      })

        const userExists = existingUser.some((exUser) => exUser.id === user.id);

        if (!userExists) {
          axios.post("http://localhost:5000/users", user).then(() => {
            setStatus(true);
            e.target.reset();
            setTimeout(()=>{
                mynav('/login')
            },2000)
          });
        } 
        else {
          setStatus(false);
        }
      
   
    
  }

  return (
    <>
      <div className="container-fluid vh-100 d-flex justify-content-center align-items-center">
        <div className="card shadow p-4" style={{ width: "400px" }}>
          <h3 className="text-center mb-4">SignUp</h3>

          <form onSubmit={signUpForm}>
            <div className="mb-4">
              <input type="text" className="form-control" placeholder="Enter Username"  name="id" onChange={handleChange} required/>
            </div>

             <div className="mb-4">
              <input type="email" className="form-control" placeholder="Enter Email id" name="email" onChange={handleChange} required/>
            </div>

            <div className="mb-4">
              <input type="password" className="form-control" placeholder="Enter Password" name="password" onChange={handleChange} required/>
            </div>

             <div className="mb-4">
              <input type="text" className="form-control" placeholder="Enter Phone No" name="phone" onChange={handleChange} required/>
            </div>

            <div className="d-flex justify-content-around">
              <button type="submit" className="btn btn-warning px-4" onClick={()=>{setStatus(false)}}>Register</button>
              
            </div>
             {status !== null && (status ? 
               (<div className="alert alert-success mt-4">Registered Successfully...! </div>) : 
               (<div className="alert alert-danger mt-4"> User already exists...!</div>)
            )}
          </form>
        </div>
      </div>
    </>
  );
}
