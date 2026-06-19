import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">CarWash</h3>
            <p className="text-gray-300">
              Layanan cuci mobil profesional dengan teknologi terkini dan harga terjangkau.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-primary transition-colors">
                  Layanan
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-gray-300 hover:text-primary transition-colors">
                  Pesan Sekarang
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Layanan Kami</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Cuci Standar</li>
              <li>Cuci Premium</li>
              <li>Coating Kaca</li>
              <li>Detailing Interior</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Hubungi Kami</h3>
            <ul className="space-y-2 text-gray-300">
              <li>📞 +62 812-3456-7890</li>
              <li>📧 info@carwash.com</li>
              <li>📍 Jl. Merdeka No. 123</li>
              <li>⏰ Buka: 08:00 - 20:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300">&copy; 2026 CarWash. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                Facebook
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                Instagram
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
