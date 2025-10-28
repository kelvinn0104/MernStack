import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  const perfumes = [
    {
      id: 1,
      name: "Chanel No. 5",
      brand: "Chanel",
      price: 150.0,
      gender: "Female",
      badge: "EDP",
      reviews: 1,
      bgColor: "bg-pink-200",
      image:
        "https://cdn.platform.next/common/items/default/default/itemimages/3_4Ratio/product/lge/R81395s.jpg",
    },
    {
      id: 2,
      name: "Sauvage",
      brand: "Dior",
      price: 120.0,
      gender: "Male",
      badge: "EDT",
      reviews: 1,
      bgColor: "bg-blue-200",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzKg1S8OCOY0w5_6IJBujTPckbRWxANoKkuQ&s",
    },
    {
      id: 3,
      name: "Black Orchid",
      brand: "Tom Ford",
      price: 180.0,
      gender: "Unisex",
      badge: "Extract",
      reviews: 1,
      bgColor: "bg-cyan-200",
      image:
        "https://m.media-amazon.com/images/I/71t9wFKYOcL._AC_UF350,350_QL80_.jpg",
      special: true,
    },
    {
      id: 4,
      name: "The DON",
      brand: "Armaf",
      price: 95.0,
      gender: "Male",
      badge: "EDT",
      reviews: 1,
      bgColor: "bg-gray-300",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRub79hKFwcM1eI6Vp2SSsF8pzzNB4lwU95Q&s",
    },
    {
      id: 5,
      name: "Vanilla",
      brand: "Tom Ford",
      price: 165.0,
      gender: "Female",
      badge: "EDP",
      reviews: 1,
      bgColor: "bg-amber-100",
      image:
        "https://yperfume.net/wp-content/uploads/2023/12/Nuoc-Hoa-Tom-Ford-Vanilla-Sex-Y-Perfume-4-1.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-400 via-purple-500 to-blue-500">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Sparkles className="w-8 h-8 text-purple-600" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              Welcome to Perfume Collection
            </h1>
          </div>
          <p className="text-center text-gray-500">
            Discover your signature scent from our exclusive collection
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search by Name
              </label>
              <input
                type="text"
                placeholder="Enter perfume name..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Brand
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>All Brands</option>
              </select>
            </div>

            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Audience
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>All</option>
              </select>
            </div>

            <div className="md:col-span-1 flex items-end">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Perfumes Section */}
        <div className="mb-4">
          <h2 className="text-white text-2xl font-bold">
            Perfumes{" "}
            <span className="bg-white text-purple-600 px-3 py-1 rounded-full text-lg ml-2">
              {perfumes.length}
            </span>
          </h2>
        </div>

        {/* Perfume Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {perfumes.map((perfume) => (
            <div
              key={perfume.id}
              className={`rounded-2xl overflow-hidden shadow-xl border-4 ${
                perfume.special ? "border-yellow-400" : "border-transparent"
              }`}
            >
              {/* Image Section */}
              <div
                className={`${perfume.bgColor} h-64 flex items-center justify-center p-6`}
              >
                <img
                  src={perfume.image}
                  alt={perfume.name}
                  className="h-full w-auto object-contain"
                />
              </div>

              {/* Content Section */}
              {/* Content Section */}
              <div className="bg-white p-5 flex flex-col">
                {/* Badge với height cố định */}
                <div className="h-7 mb-2">
                  {perfume.special && (
                    <span className="inline-block bg-yellow-400 text-gray-800 text-xs font-bold px-3 py-1 rounded-full">
                      EXTRACT
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {perfume.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3 flex items-center gap-1">
                  <span>🏷️</span> {perfume.brand}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <span className="bg-cyan-400 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {perfume.gender}
                  </span>
                  <span className="bg-gray-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {perfume.badge}
                  </span>
                </div>

                {/* Phần dưới đẩy xuống cuối */}
                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-blue-600 text-2xl font-bold">
                      ${perfume.price.toFixed(2)}
                    </span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm">
                      View Details →
                    </button>
                  </div>

                  <div className="text-gray-500 text-sm flex items-center gap-1">
                    <span>💬</span> {perfume.reviews} review
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
