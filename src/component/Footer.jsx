
import {data, Link} from 'react-router-dom'
export default function Footer(){
    return(
        <>
         <div className='bg-light row p-2 ms-2 me-2'>
            <div className='col-md-3 p-4'>
                <h4 className='fs-5'>About Us</h4>
                <p className='fs-6 text-body-tertiary'>At Artistry, we curate a unique collection of handcrafted sculptures and paintings,
                     designed to enhance your living space with elegance and creativity.</p>

                <Link to="/about" className="footer-link">Learn More</Link>
            </div>
            <div className='col-md-3 p-4'>
                <h4 className='fs-5'>Customer Service</h4>
                <div>
                    <ul className="list-unstyled">
                        <li className="text-decoration-none footer-link">Contact Us</li>
                        <li className=" text-decoration-none footer-link">FAQs</li>
                        <li className=" text-decoration-none footer-link">Shipping Information</li>
                        <li className=" text-decoration-none footer-link">Return Policy</li>
                        <li className=" text-decoration-none footer-link">Privacy Policy</li>
                    </ul>
                </div>
            </div>
            <div className='col-md-3 p-4'>
                <h4 className='fs-5'>Our Collection</h4>
                <div>
                    <ul className="list-unstyled">
                        <li><Link to="/sculptures" className="text-decoration-none footer-link">Scupltures</Link></li>
                        <li> <Link to="/painting" className="text-decoration-none footer-link">Paintings</Link></li>
                        <li><Link to="/handiCrafts" className=" text-decoration-none footer-link">HandiCrafts</Link></li>
                        <li><Link to="/homeDecor" className="text-decoration-none footer-link">Home Decor</Link></li>
                        <li><Link to="/customisedOrder" className="text-decoration-none footer-link">Customised Orders</Link></li>
                    </ul>
                    
                </div>
            </div>
            <div className='col-md-3 p-4'>
                <h4 className='fs-5'>Subcription to your NewLetter</h4>

                <p className='text-body-secondary'>Get the latest updates on new arrivals and exclusive offers.</p>

                <div className='d-flex'>
                    <input type="email" placeholder='Email' name='email ' className="form-control"/>
                    <button className='btn btn-warning'>Subscription</button>
                </div>
            </div>
         </div>
          <div className='text-center text-body-secondary bg-white mt-2 mb-2 '>
                © {new Date().getFullYear()} Sirppam. All rights reserved.
            </div>
        </>
    )
}