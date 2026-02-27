import { useNavigate } from "react-router-dom";
import bgImage from "../assets/image/bg-image.jpg";

export default function HomeAbout() {

   const mynav=useNavigate()

    let mystyle={
          height: "50vh",
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }

  return (

     // first container.....
    <div>
      {/* <div className="text-white text-center d-flex align-items-center justify-content-center" style={mystyle}>
        <div>
          <h1 className="fs-1 fw-bold text-uppercase text-warning">About Sirppam</h1>
          <p>Crafting Timeless Art with Passion</p>
        </div>
      </div> */}

      {/* About Content */}
      <div className="container py-5 mt-2">

        <div  className="text-center mb-5">
          <h2 className="text-uppercase fw-bold">About Us </h2>
        </div>
        <div className="row align-items-center">

          {/* Left Side Image */}
          <div className="col-md-6 mb-4">
            <img
              src={bgImage}
              alt="About Sirppam"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Right Side Content */}
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">Our Story</h2>
            <p>
              <strong>Sirppam</strong> is a celebration of traditional
              craftsmanship blended with modern artistic vision. Every sculpture
              is handcrafted with care, preserving cultural heritage while
              embracing contemporary elegance.
            </p>
            <p>
              We believe art is more than decoration — it is emotion, culture,
              and identity. Our mission is to bring meaningful, handcrafted
              sculptures into homes and sacred spaces.
            </p>

            <button className="btn btn-warning mt-3 px-4" onClick={()=>{mynav("/about")}}>View About</button>
          </div>

        </div>
      </div>
      

    </div>
  );
}
