import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import BookingModal from "../components/BookingModal";

function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    fetchHotel();
  }, []);
  async function fetchHotel() {
    try {
      const response = await API.get("/hotels/");
      const selectedHotel = response.data.data.find(
        (item) => item.id === Number(id)
      );

      setHotel(selectedHotel);
    } catch (error) {
      console.error(error);
    }
  }

  if (!hotel) {
    return (
      <div className="text-center mt-20 text-2xl font-bold">
        Loading...
      </div>);
  }

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-6">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          className="w-full h-[500px] rounded-3xl object-cover shadow-xl"
        />
        <div className="grid lg:grid-cols-3 gap-10 mt-10">
          <div className="lg:col-span-2">
            <h1 className="text-5xl font-bold">
              {hotel.name}
            </h1>
            <div className="flex gap-5 mt-5">
              <span className="bg-yellow-400 px-4 py-2 rounded-full font-semibold">
                ⭐ {hotel.rating}</span>

              <span className="text-gray-600 text-lg">
                📍 {hotel.location} </span>

            </div>
            <p className="mt-8 text-gray-700 leading-8 text-lg">
              {hotel.description}
            </p>

          </div>
          <div>
            <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-28">
              <h2 className="text-4xl font-bold text-blue-600">
                ₹{Number(hotel.price).toLocaleString()}

              </h2>

              <p className="text-gray-500">
                per night     </p>

              <button
                onClick={() => setShowBooking(true)}
                className="w-full bg-blue-600 text-white py-4 rounded-xl mt-8 hover:bg-blue-700 transition"
              >
                Book Now
              </button>

              <button
                onClick={() => window.history.back()}
                className="w-full mt-4 border py-4 rounded-xl hover:bg-gray-100"
              >
                Back
              </button>
            </div>
          </div>
        </div>


        <h2 className="text-4xl font-bold mt-20 mb-8">
          Hotel Gallery  </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotel.photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt=""
              className="rounded-2xl h-64 w-full object-cover hover:scale-105 transition duration-300"
            />
          ))}

        </div>

      </div>
      {showBooking && (
        <BookingModal
          hotel={hotel}
          onClose={() => setShowBooking(false)}
        />
      )}
    </div>
  );
}

export default HotelDetails;