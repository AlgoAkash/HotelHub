import { useNavigate } from "react-router-dom";
import goa from "../assets/images/goa.jpg";
import mumbai from "../assets/images/mumbai.jpg";
import jaipur from "../assets/images/jaipur.jpg";

function TrendingDestinations() {
  const navigate = useNavigate();
  const destinations = [
    {
      name: "Goa",
      image: goa,
    },
    {
      name: "Mumbai",
      image: mumbai,
    },
    {
      name: "Jaipur",
      image: jaipur,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-20">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h2 className="text-4xl font-bold">
            Trending Destinations</h2>

          <p className="text-gray-500 mt-2">
            Discover the most popular places loved by travelers.</p>

        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {destinations.map((city) => (
          <div
            key={city.name}
            onClick={() =>
              navigate(`/hotels?search=${city.name}`)
            }
            className="group relative overflow-hidden rounded-3xl cursor-pointer shadow-lg"
          >
            <img
              src={city.image}
              className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/35"></div>
            <div className="absolute bottom-6 left-6">

              <h2 className="text-white text-3xl font-bold">
                {city.name}
              </h2>

              <p className="text-white/80 mt-2">
                Explore Hotels →
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default TrendingDestinations;