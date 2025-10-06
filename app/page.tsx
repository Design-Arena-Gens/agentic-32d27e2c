"use client";

import { useState } from "react";

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  priceRange: string;
  location: string;
  notes: string;
}

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    cuisine: "",
    rating: 5,
    priceRange: "$$",
    location: "",
    notes: "",
  });
  const [compareMode, setCompareMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const addRestaurant = () => {
    if (!formData.name.trim()) return;

    const newRestaurant: Restaurant = {
      id: Date.now().toString(),
      ...formData,
    };

    setRestaurants([...restaurants, newRestaurant]);
    setFormData({
      name: "",
      cuisine: "",
      rating: 5,
      priceRange: "$$",
      location: "",
      notes: "",
    });
  };

  const deleteRestaurant = (id: string) => {
    setRestaurants(restaurants.filter((r) => r.id !== id));
    setSelectedIds(selectedIds.filter((sid) => sid !== id));
  };

  const toggleSelection = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((sid) => sid !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedRestaurants = restaurants.filter((r) =>
    selectedIds.includes(r.id)
  );

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          🍽️ Restaurant Comparison
        </h1>

        {/* Add Restaurant Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">
            Add Restaurant
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Restaurant Name *"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
              type="text"
              placeholder="Cuisine Type"
              value={formData.cuisine}
              onChange={(e) =>
                setFormData({ ...formData, cuisine: e.target.value })
              }
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
              type="text"
              placeholder="Location"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <div className="flex items-center gap-2">
              <label className="text-gray-700 font-medium">Rating:</label>
              <select
                value={formData.rating}
                onChange={(e) =>
                  setFormData({ ...formData, rating: Number(e.target.value) })
                }
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 flex-1"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {"⭐".repeat(n)}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-gray-700 font-medium">Price:</label>
              <select
                value={formData.priceRange}
                onChange={(e) =>
                  setFormData({ ...formData, priceRange: e.target.value })
                }
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 flex-1"
              >
                <option value="$">$ (Budget)</option>
                <option value="$$">$$ (Moderate)</option>
                <option value="$$$">$$$ (Expensive)</option>
                <option value="$$$$">$$$$ (Very Expensive)</option>
              </select>
            </div>
            <textarea
              placeholder="Notes"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 md:col-span-2 lg:col-span-3"
              rows={2}
            />
          </div>
          <button
            onClick={addRestaurant}
            className="mt-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
          >
            Add Restaurant
          </button>
        </div>

        {/* Compare Toggle */}
        {restaurants.length > 0 && (
          <div className="mb-6 flex justify-center">
            <button
              onClick={() => {
                setCompareMode(!compareMode);
                if (compareMode) setSelectedIds([]);
              }}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                compareMode
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-blue-500 hover:bg-blue-600 text-white"
              }`}
            >
              {compareMode ? "Exit Compare Mode" : "Compare Restaurants"}
            </button>
          </div>
        )}

        {/* Restaurant List/Grid */}
        {restaurants.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            <p className="text-xl">No restaurants added yet.</p>
            <p className="mt-2">Add your first restaurant above!</p>
          </div>
        ) : compareMode ? (
          <>
            {/* Selection Grid */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">
                Select Restaurants to Compare ({selectedIds.length} selected)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {restaurants.map((restaurant) => (
                  <div
                    key={restaurant.id}
                    onClick={() => toggleSelection(restaurant.id)}
                    className={`cursor-pointer border-2 rounded-lg p-4 transition-all ${
                      selectedIds.includes(restaurant.id)
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-300 bg-white hover:border-blue-300"
                    }`}
                  >
                    <h3 className="font-bold text-lg text-gray-800">
                      {restaurant.name}
                    </h3>
                    <p className="text-gray-600">{restaurant.cuisine}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-yellow-500">
                        {"⭐".repeat(restaurant.rating)}
                      </span>
                      <span className="font-semibold text-green-600">
                        {restaurant.priceRange}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Comparison Table */}
            {selectedRestaurants.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6 overflow-x-auto">
                <h2 className="text-2xl font-semibold mb-4 text-gray-700">
                  Comparison
                </h2>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                        Property
                      </th>
                      {selectedRestaurants.map((restaurant) => (
                        <th
                          key={restaurant.id}
                          className="border border-gray-300 px-4 py-2 text-left font-semibold"
                        >
                          {restaurant.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-medium">
                        Cuisine
                      </td>
                      {selectedRestaurants.map((restaurant) => (
                        <td
                          key={restaurant.id}
                          className="border border-gray-300 px-4 py-2"
                        >
                          {restaurant.cuisine || "-"}
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 font-medium">
                        Rating
                      </td>
                      {selectedRestaurants.map((restaurant) => (
                        <td
                          key={restaurant.id}
                          className="border border-gray-300 px-4 py-2"
                        >
                          <span className="text-yellow-500">
                            {"⭐".repeat(restaurant.rating)}
                          </span>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-medium">
                        Price Range
                      </td>
                      {selectedRestaurants.map((restaurant) => (
                        <td
                          key={restaurant.id}
                          className="border border-gray-300 px-4 py-2 text-green-600 font-semibold"
                        >
                          {restaurant.priceRange}
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2 font-medium">
                        Location
                      </td>
                      {selectedRestaurants.map((restaurant) => (
                        <td
                          key={restaurant.id}
                          className="border border-gray-300 px-4 py-2"
                        >
                          {restaurant.location || "-"}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-medium">
                        Notes
                      </td>
                      {selectedRestaurants.map((restaurant) => (
                        <td
                          key={restaurant.id}
                          className="border border-gray-300 px-4 py-2"
                        >
                          {restaurant.notes || "-"}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-xl text-gray-800">
                    {restaurant.name}
                  </h3>
                  <button
                    onClick={() => deleteRestaurant(restaurant.id)}
                    className="text-red-500 hover:text-red-700 font-bold text-xl"
                  >
                    ×
                  </button>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-600">
                    <span className="font-semibold">Cuisine:</span>{" "}
                    {restaurant.cuisine || "-"}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Location:</span>{" "}
                    {restaurant.location || "-"}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-500 text-lg">
                      {"⭐".repeat(restaurant.rating)}
                    </span>
                    <span className="font-bold text-green-600 text-lg">
                      {restaurant.priceRange}
                    </span>
                  </div>
                  {restaurant.notes && (
                    <p className="text-gray-600 text-sm italic mt-3 pt-3 border-t border-gray-200">
                      {restaurant.notes}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
