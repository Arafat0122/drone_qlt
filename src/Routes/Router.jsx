import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home/Home";
import Layout from "../Layout/Layout";
import Drones from "../Pages/Drones/Drones";
import DroneDetail from "../Pages/Drones/DroneDetail";
import Accessories from "../Pages/Accessories/Accessories";
import AccessoryDetail from "../Pages/Accessories/AccessoryDetail";
import Support from "../Pages/Support/Support";
import Repair from "../Pages/Repair/Repair";
import PrivacyProtocol from "../Pages/LegalDocument/PrivacyProtocol";
import TermsOfFlight from "../Pages/LegalDocument/TermsOfFlight";
import ScrollToTop from "./ScrollToTop";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <>
            <ScrollToTop />
            <Layout />
        </>,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/drones",
                element: <Drones />
            },
            {
                path: "/drones/:id",
                element: <DroneDetail />
            },
            {
                path: "/accessories",
                element: <Accessories />
            },
            {
                path: "/accessories/:id",
                element: <AccessoryDetail />
            },
            {
                path: "/support",
                element: <Support />
            },
            {
                path: "/repair",
                element: <Repair />
            },
            {
                path: "/privacy-protocol",
                element: <PrivacyProtocol />
            },
            {
                path: "/terms-of-flight",
                element: <TermsOfFlight />
            },
        ]
    },
]);