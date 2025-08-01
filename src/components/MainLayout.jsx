'use client'

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MainLayout({ children }) {
  const pathname = usePathname();
  
  // Check if current path is admin page
  const isAdminPage = pathname?.startsWith('/admin');
  
  // If it's an admin page, don't render navbar and footer
  if (isAdminPage) {
    return <>{children}</>;
  }
  
  // For non-admin pages, render with navbar and footer
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
} 