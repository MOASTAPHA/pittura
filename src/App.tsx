import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";

import { lazy, Suspense } from "react";
import Index from "./pages/Index";

// Route-level code splitting: the homepage loads immediately; heavier pages
// (e.g. Explore with Leaflet) are only downloaded when visited.
const Explore = lazy(() => import("./pages/Explore"));
const About = lazy(() => import("./pages/About"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Membership = lazy(() => import("./pages/Membership"));
const NotFound = lazy(() => import("./pages/NotFound"));

const PageFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#F5F0E8]" aria-busy="true">
    <div className="w-8 h-8 rounded-full border-2 border-[#B8945F] border-t-transparent animate-spin" />
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<PageFallback />}>
          <Routes>
            {/* Core Pages */}
            <Route path="/" element={<Index />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/membership" element={<Membership />} />
            
            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Legacy Redirects */}
            <Route path="/museums" element={<Navigate to="/explore" replace />} />
            <Route path="/artifacts" element={<Navigate to="/explore" replace />} />
            <Route path="/tours" element={<Navigate to="/explore" replace />} />
            {/* Auctions were removed from the MVP scope (legal risk around antiquities trading) */}
            <Route path="/auctions/*" element={<Navigate to="/explore" replace />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/virtual-museum" element={<Navigate to="/explore" replace />} />
            
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
