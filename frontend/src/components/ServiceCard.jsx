import { useNavigate } from 'react-router-dom';

export default function ServiceCard({ icon, title, description, price, features }) {
  const navigate = useNavigate();

  const handleBooking = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate('/booking');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-6 border-t-4 border-primary">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-dark mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>

      {features && (
        <ul className="mb-4 space-y-2">
          {features.map((feature, idx) => (
            <li key={idx} className="text-gray-700 flex items-center">
              <span className="text-primary mr-2">✓</span>
              {feature}
            </li>
          ))}
        </ul>
      )}

      <div className="flex justify-between items-center mt-6">
        <span className="text-3xl font-bold text-primary">Rp {price?.toLocaleString('id-ID')}</span>
        <button
          onClick={handleBooking}
          className="bg-primary text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors font-semibold cursor-pointer"
        >
          Pesan
        </button>
      </div>
    </div>
  );
}
