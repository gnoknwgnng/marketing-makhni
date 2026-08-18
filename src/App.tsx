import { Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/next"
import MainLayout from "@/layouts/MainLayout";
import Home1Page from "@/pages/Home1Page";
import About2Page from "@/pages/About2Page";
import Services2Page from "@/pages/Services2Page";
import Portfolio3Page from "@/pages/Portfolio3Page";
import PortfolioDetails1Page from "@/pages/PortfolioDetails1Page";
import PortfolioDetails2Page from "@/pages/PortfolioDetails2Page";
import PortfolioDetails3Page from "@/pages/PortfolioDetails3Page";
import PortfolioDetails4Page from "@/pages/PortfolioDetails4Page";
import PortfolioDetails5Page from "@/pages/PortfolioDetails5Page";
import PortfolioDetails6Page from "@/pages/PortfolioDetails6Page";
import Archive2Page from "@/pages/Archive2Page";
import BlogDetailsPage from "@/pages/BlogDetailsPage";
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

        {/* Marketing Makhni Portfolio Details */}
        <Route path="/portfolio-details-1" element={<PortfolioDetails1Page />} />
        <Route path="/portfolio-details-2" element={<PortfolioDetails2Page />} />
        <Route path="/portfolio-details-3" element={<PortfolioDetails3Page />} />
        <Route path="/portfolio-details-4" element={<PortfolioDetails4Page />} />
        <Route path="/portfolio-details-5" element={<PortfolioDetails5Page />} />
        <Route path="/portfolio-details-6" element={<PortfolioDetails6Page />} />
        <Route path="/portfolio-details" element={<PortfolioDetails1Page />} />

        {/* Marketing Makhni Blogs Page */}
        <Route path="/archive-2" element={<Archive2Page />} />
        <Route path="/blogs" element={<Archive2Page />} />
        <Route path="/archive" element={<Archive2Page />} />

        {/* Marketing Makhni Blog Details */}
        <Route path="/blog-details" element={<BlogDetailsPage />} />
        <Route path="/blog-details-1" element={<BlogDetailsPage />} />

        {/* Marketing Makhni Contact Us Page */}
        <Route path="/contact-1" element={<Contact1Page />} />
        <Route path="/contact" element={<Contact1Page />} />

        {/* 404 Not Found Page */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
