import { Link } from "react-router-dom";
import bgImage from "../assets/image/bg-image.jpg";

export default function Header() {
  return (
    <>
      <div className="hero-section">

        <div className="d-flex justice-content-around mb-5 btn-top">
            <Link className="btn btn-outline-warning me-5 w-25" to={'/sculptures'}>Sculptures</Link>
            <Link className="btn btn-outline-warning me-5 w-25" to={'/painting'}>Painting</Link>
            <Link className="btn btn-outline-warning me-5 w-25" to={'/handiCrafts'}>Handicrafts</Link>
            <Link className="btn btn-outline-warning me-5 w-25" to={'/homeDecor'}>Home Decor</Link>
            <Link className="btn btn-outline-warning me-5 w-25" to={'/customisedOrder'}>Customised Order</Link>
        </div>

        <div className="hero-content text-center">
          <div>
            <h1 className="text-white">Discover Beautiful Sculptures</h1>
            <p className="text-white">Handcrafted art that speaks emotion</p>
            <button className="btn btn-warning mt-3 px-4">Explore Now <i class="fa-regular fa-hand-point-right ms-2 fs-5"></i></button>
          </div>
        </div>
      </div>
    </>
  );
}
