import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext";
import HotelCard from "../components/HotelCard";

function Favorites() {
  const { favorites } = useContext(FavoriteContext);
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8">
        My Favorite Hotels</h1>
      {favorites.length === 0 ? (
        <div className="text-center py-24">
          <h2 className="text-4xl mb-3">
            ❤️
          </h2>
          <h1 className="text-3xl font-bold">
            No Favorite Hotels Yet</h1>

          <p className="text-gray-500 mt-3">
            Start exploring hotels and save your favorites. </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
}
export default Favorites;