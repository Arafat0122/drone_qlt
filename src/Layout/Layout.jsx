import { Outlet } from "react-router-dom";
import Navbar from "../Common/Navbar/Navbar";
import CustomCursor from "../Common/CustomCursor/CustomCursor";
import Footer from "../Common/Footer/Footer";

const Layout = () => {
    return (
        <div className="min-h-screen bg-[#050505] selection:bg-blue-500/30">

            <CustomCursor />

            <Navbar />

            <main className="max-w-7xl mx-auto">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default Layout;