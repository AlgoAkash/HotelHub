import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext";

function Navbar() {
    const { favorites } = useContext(FavoriteContext);

    return (
        <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-md z-50">
            <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

                <h1 className="text-3xl font-bold">
                    Hotel<span className="text-blue-600">Hub</span></h1>


                <div className="flex items-center gap-10">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                                : "hover:text-blue-600 transition"}
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/hotels"
                        className={({ isActive }) =>
                            isActive
                                ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                                : "hover:text-blue-600 transition"
                        }
                    >
                        Hotels
                    </NavLink>
                    <NavLink
                        to="/favorites"
                        className={({ isActive }) =>
                            isActive
                                ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                                : "hover:text-blue-600 transition"
                        }
                    >
                        Favorites ({favorites.length})
                    </NavLink>

                    {/* <NavLink
                        to="/hotels"
                        className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
                    >
                        Explore Hotels
                    </NavLink> */}

                </div>

            </div>
        </nav>
    );
}

export default Navbar;