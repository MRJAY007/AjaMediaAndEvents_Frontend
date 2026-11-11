import React from 'react';


import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Balloons from "../components/Balloons";
import Imagegallery from "../components/Imagegallery";
import Occasions from "../components/Occasions/Occasions";
import Testimonials from "../components/Testimonials/Testimonials";
import Offerings from "../components/Offerings/Offerings";
import Enquiry from "../components/Enquiry/Enquiry";
import Whatsappbutton from "../components/Whatsappbutton/Whatsappbutton";
import "./Home.css";

function Home() {
    return (
        <div>
            <Navbar />
            <Hero />
            <Balloons />
            <Imagegallery />
            <Occasions/>
            <Testimonials/>
            <Offerings/>
            <Enquiry/>
            <Whatsappbutton/>
        </div>
    );
}

export default Home;
