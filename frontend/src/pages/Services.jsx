import ServiceCard from '../components/ServiceCard';

export default function Services() {
  const allServices = [
    {
      id: 1,
      icon: '🧼',
      title: 'Cuci Standar',
      description: 'Paket cuci dasar untuk mobil Anda dengan hasil yang memuaskan',
      price: 50000,
      features: ['Cuci body', 'Cuci roda', 'Lap kering', 'Pembersihan standar'],
    },
    {
      id: 2,
      icon: '✨',
      title: 'Cuci Premium',
      description: 'Paket lengkap dengan perawatan ekstra untuk hasil maksimal',
      price: 100000,
      features: ['Cuci body premium', 'Interior vacuum', 'Wax coating', 'Parfum mobil'],
    },
    {
      id: 3,
      icon: '🛡️',
      title: 'Coating Kaca',
      description: 'Proteksi kaca dari hujan, debu, dan polusi udara',
      price: 75000,
      features: ['Coating kaca depan', 'Perlindungan 6 bulan', 'Uji coba gratis', 'Garansi'],
    },
    {
      id: 4,
      icon: '🪑',
      title: 'Detailing Interior',
      description: 'Pembersihan interior menyeluruh untuk kenyamanan berkendara',
      price: 150000,
      features: ['Vacuum lengkap', 'Bersih dashboard', 'Desinfeksi', 'Aromaterapi premium'],
    },
    {
      id: 5,
      icon: '🧽',
      title: 'Pole Mobil',
      description: 'Penghalusan cat untuk hasil yang lebih berkilau',
      price: 120000,
      features: ['Poles area tertentu', 'Finishing sempurna', 'Gloss coating', 'Proteksi UV'],
    },
    {
      id: 6,
      icon: '🚗',
      title: 'Paket Lengkap',
      description: 'Kombinasi semua layanan dengan harga paket khusus',
      price: 350000,
      features: ['Semua layanan', 'Diskon khusus', 'Prioritas booking', 'Konsultasi gratis'],
    },
  ];

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-dark mb-4">Daftar Layanan Kami</h1>
          <p className="text-xl text-gray-600">
            Pilih layanan yang sesuai dengan kebutuhan perawatan kendaraan Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allServices.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-20 bg-white rounded-lg shadow-lg p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-dark mb-2">⏰ Waktu Operasional</h3>
            <p className="text-gray-600">
              Senin - Minggu
              <br />
              08:00 - 20:00 WIB
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-dark mb-2">📍 Lokasi</h3>
            <p className="text-gray-600">
              Jl. Merdeka No. 123
              <br />
              Jakarta Pusat
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-dark mb-2">📞 Hubungi Kami</h3>
            <p className="text-gray-600">
              +62 812-3456-7890
              <br />
              info@carwash.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
