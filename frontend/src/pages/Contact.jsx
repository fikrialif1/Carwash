export default function Contact() {
  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-dark mb-4">Hubungi Kami</h1>
          <p className="text-xl text-gray-600">Kami siap membantu menjawab pertanyaan Anda</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-5xl mb-4">📍</div>
            <h3 className="text-xl font-bold mb-2">Alamat</h3>
            <p className="text-gray-600">
              Jl. Merdeka No. 123
              <br />
              Jakarta Pusat 12000
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-5xl mb-4">📞</div>
            <h3 className="text-xl font-bold mb-2">Telepon</h3>
            <p className="text-gray-600">
              +62 812-3456-7890
              <br />
              +62 21-5555-6789
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-5xl mb-4">📧</div>
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <p className="text-gray-600">
              info@carwash.com
              <br />
              support@carwash.com
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-dark">Kirim Pesan</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Nama</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Masukkan nama Anda"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Subjek</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Masukkan subjek pesan"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Pesan</label>
              <textarea
                rows="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Tulis pesan Anda..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors"
            >
              Kirim Pesan
            </button>
          </form>
        </div>

        {/* Map or Additional Info */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-6 text-dark">Jam Operasional</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Hari Kerja</h3>
              <p className="text-gray-600">
                Senin - Jumat: 08:00 - 20:00 WIB
                <br />
                Sabtu: 08:00 - 21:00 WIB
                <br />
                Minggu: 09:00 - 20:00 WIB
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Layanan</h3>
              <p className="text-gray-600">
                Layanan siap menerima pemesanan untuk tanggal dan jam tertentu.
                <br />
                Waktu pelayanan kurang lebih 30 menit - 2 jam tergantung layanan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
