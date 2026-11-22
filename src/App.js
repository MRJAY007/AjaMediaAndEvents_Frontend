import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Decorations from './pages/Decorations';
import FoodMenus from './pages/FoodMenus';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import Gallery from './pages/Gallery';
import AdminApp from './admin/AdminApp';

// Scrolls to #section links (like /#enquiry) after navigating, otherwise to the top
function ScrollToHash() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        const target = hash ? document.getElementById(hash.slice(1)) : null;
        if (target) target.scrollIntoView();
        else window.scrollTo(0, 0);
    }, [pathname, hash]);

    return null;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/decorations" element={<Decorations />} />
                   <Route path="/food-menus" element={<FoodMenus />} />
                   <Route path="/aboutus" element={<AboutUs/>}/>
                   <Route path="/contactus" element={<ContactUs/>}/>
                   <Route path="/gallery" element={<Gallery/>}/>
                   <Route path="/admin/*" element={<AdminApp />} />
                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
            <ScrollToHash />
        </BrowserRouter>
    );
}

export default App;