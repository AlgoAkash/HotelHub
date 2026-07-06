import { useEffect, useState } from "react";
import API from "../services/api";
import HotelCard from "../components/HotelCard";
import Hero from "../components/Hero";
import { Link } from "react-router-dom";
import TrendingDestinations from "../components/TrendingDestinations";

function Home() {
  const [hotels, setHotels] = useState([]);
  useEffect(() => {
    fetchHotels();
  }, []);

  async function fetchHotels() {
    try {
      const response = await API.get("/hotels/");
      setHotels(response.data.data.slice(0, 6));
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <Hero />
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-5xl font-bold">
              <TrendingDestinations />
              Featured Hotels
            </h2>
            <p className="text-gray-500 mt-3 text-lg">
              Luxury stays carefully selected for your next vacation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
            />
          ))}

        </div>
        <div className="text-center mt-12">
          <Link
            to="/hotels"
            className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition"
          >
            View All Hotels →
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;