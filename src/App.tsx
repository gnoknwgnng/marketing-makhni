import { Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/next"
import MainLayout from "@/layouts/MainLayout";
import Home1Page from "@/pages/Home1Page";
import About2Page from "@/pages/About2Page";
import Services2Page from "@/pages/Services2Page";
import Portfolio3Page from "@/pages/Portfolio3Page";
import Archive2Page from "@/pages/Archive2Page";
import Contact1Page from "@/pages/Contact1Page";
import NotFoundPage from "@/pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout headerStyle={1} footerStyle={1} />}>
        {/* Main Index Page - Marketing Makhni Home */}
        <Route path="/" element={<Home1Page />} />

        {/* Marketing Makhni About Us */}
        <Route path="/about-2" element={<About2Page />} />
        <Route path="/about" element={<About2Page />} />

        {/* Marketing Makhni Our Services */}
        <Route path="/services-2" element={<Services2Page />} />
        <Route path="/services" element={<Services2Page />} />

        {/* Marketing Makhni Portfolio Page */}
        <Route path="/portfolio-3" element={<Portfolio3Page />} />
        <Route path="/portfolio" element={<Portfolio3Page />} />

        {/* Marketing Makhni Blogs Page */}
        <Route path="/archive-2" element={<Archive2Page />} />
        <Route path="/blogs" element={<Archive2Page />} />
        <Route path="/archive" element={<Archive2Page />} />

        {/* Marketing Makhni Contact Us Page */}
        <Route path="/contact-1" element={<Contact1Page />} />
        <Route path="/contact" element={<Contact1Page />} />

        {/* 404 Not Found Page */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
