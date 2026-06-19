import BookingForm from '../components/BookingForm';

export default function Booking() {
  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-dark mb-4">Pesan Layanan Kami</h1>
          <p className="text-xl text-gray-600">
            Isi formulir di bawah untuk melakukan pemesanan layanan cuci mobil
          </p>
        </div>

        <BookingForm />

        {/* Info Box */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-4xl mb-4">✓</div>
            <h3 className="text-lg font-bold mb-2">Konfirmasi Instan</h3>
            <p className="text-gray-600">Dapatkan konfirmasi pemesanan melalui WhatsApp</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-4xl mb-4">🚗</div>
            <h3 className="text-lg font-bold mb-2">Proses Cepat</h3>
            <p className="text-gray-600">Layanan cuci cepat tanpa mengorbankan kualitas</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-lg font-bold mb-2">Pembayaran Mudah</h3>
            <p className="text-gray-600">Bayar saat tiba atau transfer sebelumnya</p>
          </div>
        </div>
      </div>
    </div>
  );
}
