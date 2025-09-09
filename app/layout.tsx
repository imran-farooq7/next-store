import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./context/cartContext";
import { PaypalProvider } from "./context/paypal";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Next Store",
  description: "A Next.js e-commerce store",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} antialiased flex flex-col min-h-screen p-0 m-0`}
      >
        <PaypalProvider>
          <CartProvider>{children}</CartProvider>
          <Toaster />
        </PaypalProvider>
      </body>
    </html>
  );
}
