import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import { Link } from 'react-router-dom';

export default function Home() {
  const services = [
    {
      id: 1,
      icon: '🧼',
      title: 'Cuci Standar',
      description: 'Paket cuci dasar untuk mobil Anda',
      price: 50000,
      features: ['Cuci body', 'Cuci roda', 'Lap kering'],
    },
    {
      id: 2,
      icon: '✨',
      title: 'Cuci Premium',
      description: 'Paket lengkap dengan perawatan ekstra',
      price: 100000,
      features: ['Cuci body premium', 'Interior vacuum', 'Wax coating', 'Parfum'],
    },
    {
      id: 3,
      icon: '🛡️',
      title: 'Coating Kaca',
      description: 'Proteksi kaca dari hujan dan debu',
      price: 75000,
      features: ['Coating kaca depan', 'Perlindungan 6 bulan', 'Uji coba gratis'],
    },
    {
      id: 4,
      icon: '🪑',
      title: 'Detailing Interior',
      description: 'Pembersihan interior menyeluruh',
      price: 150000,
      features: ['Vacuum lengkap', 'Bersih dashboard', 'Desinfeksi', 'Aromaterapi'],
    },
  ];

  return (
    <div>
      <Hero />

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark mb-4">Layanan Kami</h2>
            <p className="text-xl text-gray-600">
              Pilih layanan terbaik untuk perawatan kendaraan Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/booking"
              className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors inline-block"
            >
              Pesan Sekarang
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark mb-4">Mengapa Memilih Kami</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold mb-2">Cepat & Efisien</h3>
              <p className="text-gray-600">
                Layanan cepat tanpa mengorbankan kualitas hasil akhir yang sempurna
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-2xl font-bold mb-2">Harga Terjangkau</h3>
              <p className="text-gray-600">
                Harga kompetitif dengan kualitas profesional dan terpercaya
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-2xl font-bold mb-2">Profesional</h3>
              <p className="text-gray-600">
                Tim berpengalaman yang siap memberikan pelayanan terbaik untuk Anda
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-secondary to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Siap Membuat Mobilmu Bersih Berkilau?
          </h2>
          <p className="text-lg mb-8 text-gray-200">
            Dapatkan penawaran spesial untuk pemesanan hari ini. Hubungi kami sekarang!
          </p>
          <Link
            to="/booking"
            className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors inline-block"
          >
            Pesan Sekarang
          </Link>
        </div>
      </section>
    </div>
  );
}
