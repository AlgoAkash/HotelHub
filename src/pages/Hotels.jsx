import { useEffect, useState } from "react";
import API from "../services/api";
import HotelCard from "../components/HotelCard";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import { useSearchParams } from "react-router-dom";

function Hotels() {
  const [searchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [search, setSearch] = useState(
    searchParams.get("search") || "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchHotels();
  }, []);

  async function fetchHotels() {
    try {
      setLoading(true);
      const response = await API.get("/hotels/");
      setHotels(response.data.data);
      setError("");
    } catch (error) {
      console.error(error);
      setError("Failed to load hotels.");
    } finally {
      setLoading(false);
    }
  }

  const filteredHotels = hotels.filter(
    (hotel) =>
      hotel.name.toLowerCase().includes(search.toLowerCase()) ||
      hotel.location.toLowerCase().includes(search.toLowerCase()));
  if (loading) {
    return <Loader />;
  }
  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-red-600 text-2xl font-bold">
          {error}
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold mb-2">
          Explore Hotels
        </h1>

        <p className="text-gray-600 mb-6">
          Choose from over {hotels.length} hotels across different cities.  </p>

        <SearchBar
          search={search}
          setSearch={setSearch} />

        {filteredHotels.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-gray-600">
              No Hotels Found 😔
            </h2>

            <p className="text-gray-500 mt-2">
              Try searching with another hotel name or location.  </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {filteredHotels.slice(0, 12).map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default Hotels;