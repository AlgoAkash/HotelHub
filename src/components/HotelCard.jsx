import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext";
import { FaHeart, FaRegHeart } from "react-icons/fa";

function HotelCard({ hotel }) {
    const { favorites, toggleFavorite } = useContext(FavoriteContext);
    const isFavorite = favorites.some((item) => item.id === hotel.id);
    return (
        <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div className="relative">
                <div className="absolute top-4 left-4 bg-yellow-400 px-3 py-1 rounded-full font-semibold z-20">
                    ⭐ {hotel.rating}
                </div>

                <div className="absolute top-4 right-4 z-20">
                    <button
                        onClick={() => toggleFavorite(hotel)}
                        className="bg-white p-2 rounded-full shadow-lg hover:scale-110 transition"
                    >
                        {isFavorite ? (
                            <FaHeart className="text-red-500 text-xl" />
                        ) : (
                            <FaRegHeart className="text-gray-500 text-xl" />
                        )}
                    </button>
                </div>

                <img
                    src={hotel.thumbnail}
                    alt={hotel.name}
                    className="w-full h-60 object-cover transition duration-500 group-hover:scale-110" />

            </div>
            <div className="p-5">

                <div className="flex justify-between items-start">
                    <h2 className="text-xl font-bold">{hotel.name}</h2>

                    {/* <button
                        onClick={() => toggleFavorite(hotel)}
                        className="transition hover:scale-125"
                    >
                        {isFavorite ? (
                            <FaHeart className="text-red-500" />
                        ) : (
                            <FaRegHeart className="text-gray-400 hover:text-red-500" />
                        )}
                    </button> */}
                </div>


                <p className="text-gray-500 mt-3">
                    📍 {hotel.location}
                </p>


                <span className="bg-yellow-400 px-3 py-1 rounded-full text-sm font-semibold">
                    ⭐ {hotel.rating} </span>


                <div className="flex justify-between items-center mt-5">
                    <div>
                        <h2 className="text-3xl font-bold text-blue-600">
                            ₹{Number(hotel.price).toLocaleString()}
                        </h2>

                        <p className="text-gray-400">
                            / night
                        </p>
                    </div>

                    {/* <Link
                        to={`/hotel/${hotel.id}`}
                        className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition"
                    >
                        Details
                    </Link> */}

                </div>


                <Link
                    to={`/hotel/${hotel.id}`}
                    className="mt-5 block w-full bg-blue-600 text-white py-3 rounded-lg text-center hover:bg-blue-700 transition"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
}

export default HotelCard;