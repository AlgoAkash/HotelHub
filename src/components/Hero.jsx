import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";
import hero4 from "../assets/images/hero4.jpg";

const images = [hero1, hero2, hero3, hero4];
// const [destination, setDestination] = useState("");

function Hero() {
    const navigate = useNavigate();
    const [current, setCurrent] = useState(0);
    const [destination, setDestination] = useState("");

    useEffect(() => {
        const slider = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 5000);

        return () => clearInterval(slider);
    }, []);
    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };
    const prevSlide = () => {
        setCurrent((prev) =>
            prev === 0 ? images.length - 1 : prev - 1
        );
    };
    return (
        <section
            className="relative h-screen bg-cover bg-center duration-700"
            style={{
                backgroundImage: `url(${images[current]})`,
            }}
        >
            <div className="absolute inset-0 bg-black/55"></div>
            <button
                onClick={prevSlide}
                className="absolute left-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-md p-4 rounded-full text-white hover:bg-white/40"
            >
                <FaChevronLeft size={22} />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-md p-4 rounded-full text-white hover:bg-white/40"
            >
                <FaChevronRight size={22} />
            </button>

            <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-8 lg:px-16">
                <h1 className="text-white text-5xl md:text-6xl font-extrabold max-w-3xl leading-tight">
                    Discover Your Perfect Stay
                </h1>

                <p className="text-white text-xl mt-8 max-w-2xl">
                    Find luxury hotels, cozy resorts, and unforgettable
                    destinations across India. Whether you're planning a
                    weekend getaway or a family vacation, we've got the
                    perfect stay waiting for you.
                </p>

                <div className="mt-12 flex flex-wrap gap-5">
                    <button
                        onClick={() => navigate("/hotels")}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition"
                    >
                        Explore Hotels
                    </button>
                    <button
                        onClick={() => window.scrollTo({
                            top: window.innerHeight,
                            behavior: "smooth"
                        })}
                        className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-black transition"
                    >
                        Featured Hotels
                    </button>

                </div>
                <div className="flex flex-wrap gap-12 mt-14 text-white">
                    <div>
                        <h2 className="text-4xl font-bold">500+</h2>
                        <p className="text-gray-300">Hotels</p>
                    </div>
                    <div>
                        <h2 className="text-4xl font-bold">50+</h2>
                        <p className="text-gray-300">Cities</p>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold">4.8★</h2>
                        <p className="text-gray-300">Average Rating</p>
                    </div>
                </div>

                <div className="flex gap-3 mt-10 justify-center">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`w-4 h-4 rounded-full ${current === index
                                ? "bg-blue-500"
                                : "bg-white"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Hero;