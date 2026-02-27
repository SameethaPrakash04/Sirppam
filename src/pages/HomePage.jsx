import About from "../component/About";
import Footer from "../component/Footer";
import Header from "../component/Header";
import HomeAbout from "../component/HomeAbout";
import NewArrivals from "../component/HomeAbout";
import TestimonialComponent from "../component/Textimonial";
import AboutPage from "./AboutPage";


export default function HomePage(){
    return(
        <>
        <Header/>
        <HomeAbout/>
        <TestimonialComponent/>
        <Footer/>
        </>
    )
}