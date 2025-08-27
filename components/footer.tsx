import Link from "next/link";
import Newsletter from "./news-letter";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <section className="w-full py-8 bg-emerald-500 ">
        <div className="container mx-auto px-4 flex items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Never Miss an Update
            </h2>
            <p className="text-lg text-white max-w-2xl mx-auto">
              Join our newsletter and stay informed about new features, updates,
              and exclusive content.
            </p>
          </div>

          <Newsletter />
        </div>
      </section>
      <section className="border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © {currentYear} N Store. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                href="/privacy"
                className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
              >
                Terms
              </Link>
              <Link
                href="/contact"
                className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
