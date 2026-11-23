import { Navigate, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import MainLayout from "@/layouts/MainLayout";
import Home1Page from "@/pages/Home1Page";
import About2Page from "@/pages/About2Page";
import Services2Page from "@/pages/Services2Page";
import ServiceDetailPage from "@/pages/ServiceDetailPage";
import Portfolio3Page from "@/pages/Portfolio3Page";
import PortfolioDetailPage from "@/pages/PortfolioDetailPage";
import Archive2Page from "@/pages/Archive2Page";
import BlogPostPage from "@/pages/BlogPostPage";
import Contact1Page from "@/pages/Contact1Page";
import NotFoundPage from "@/pages/NotFoundPage";

export default function App() {
  return (
    <>
    <Analytics />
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
        <Route path="/services/:slug" element={<ServiceDetailPage />} />

        {/* Marketing Makhni Portfolio Page */}
        <Route path="/portfolio-3" element={<Portfolio3Page />} />
        <Route path="/portfolio" element={<Portfolio3Page />} />

        {/* Marketing Makhni Portfolio Details - one page per project in src/data/portfolio.json */}
        <Route path="/portfolio/:id" element={<PortfolioDetailPage />} />
        <Route path="/portfolio-details" element={<Navigate to="/portfolio" replace />} />
        <Route path="/portfolio-details-1" element={<Navigate to="/portfolio" replace />} />
        <Route path="/portfolio-details-2" element={<Navigate to="/portfolio" replace />} />
        <Route path="/portfolio-details-3" element={<Navigate to="/portfolio" replace />} />
        <Route path="/portfolio-details-4" element={<Navigate to="/portfolio" replace />} />
        <Route path="/portfolio-details-5" element={<Navigate to="/portfolio" replace />} />
        <Route path="/portfolio-details-6" element={<Navigate to="/portfolio" replace />} />

        {/* Marketing Makhni Blogs Page */}
        <Route path="/archive-2" element={<Archive2Page />} />
        <Route path="/blogs" element={<Archive2Page />} />
        <Route path="/archive" element={<Archive2Page />} />

        {/* Marketing Makhni Blog Details */}
        <Route path="/blogs/:slug" element={<BlogPostPage />} />
        <Route path="/blog-details" element={<Navigate to="/blogs" replace />} />
        <Route path="/blog-details-1" element={<Navigate to="/blogs" replace />} />

        {/* Marketing Makhni Contact Us Page */}
        <Route path="/contact-1" element={<Contact1Page />} />
        <Route path="/contact" element={<Contact1Page />} />

        {/* Legacy theme paths without their own page: redirect to the closest real page */}
        <Route path="/portfolio-1" element={<Navigate to="/portfolio" replace />} />
        <Route path="/portfolio-2" element={<Navigate to="/portfolio" replace />} />
        <Route path="/archive-1" element={<Navigate to="/blogs" replace />} />
        <Route path="/services-details" element={<Navigate to="/services" replace />} />
        <Route path="/team" element={<Navigate to="/about" replace />} />
        <Route path="/team-details" element={<Navigate to="/about" replace />} />
        <Route path="/pricing" element={<Navigate to="/contact" replace />} />
        <Route path="/faqs" element={<Navigate to="/contact" replace />} />

        {/* 404 Not Found Page */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
    </>
  );
}
