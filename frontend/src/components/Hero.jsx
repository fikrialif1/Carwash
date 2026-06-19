import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate(path);
  };

  return (
    <div
      className="relative h-96 md:h-[500px] bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(30, 58, 138, 0.8), rgba(255, 140, 0, 0.8)), url('https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=1200&h=600&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Mobil Bersih, Kendaraan Aman</h1>
          <p className="text-lg md:text-2xl mb-8 text-gray-200">
            Layanan cuci mobil profesional dengan hasil maksimal
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => handleNavigate('/booking')}
              className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors text-center cursor-pointer"
            >
              Pesan Sekarang
            </button>
            <button
              onClick={() => handleNavigate('/services')}
              className="bg-white text-secondary px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors text-center cursor-pointer"
            >
              Lihat Layanan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
