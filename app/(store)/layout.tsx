import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import React from "react";

const StoreLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="grow">{children}</main>
      <Footer />
    </div>
  );
};

export default StoreLayout;
