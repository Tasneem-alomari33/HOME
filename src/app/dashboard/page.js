import React from 'react';

const bookings = [
  {
    id: 1,
    title: "Skydiving",
    image:
      "https://images.unsplash.com/photo-1504198458649-3128b932f49b",
    date: "2026-06-10",
    people: 2,
    total: 300,
    status: "Confirmed",
  },

  {
    id: 2,
    title: "Hot Air Balloon",
    image:
      "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7",
    date: "2026-07-01",
    people: 4,
    total: 400,
    status: "Pending",
  },

  {
    id: 3,
    title: "Cable Car",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    date: "2026-08-15",
    people: 1,
    total: 50,
    status: "Cancelled",
  },
];

const Dashboard = () => {
  return (
    <div className="p-10 max-w-6xl mx-auto">

      <h1 className="text-4xl font-bold mb-8">
        My Bookings
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {bookings.map((booking) => (

          <div
            key={booking.id}
            className="bg-white shadow-lg rounded-2xl overflow-hidden"
          >

            <img
              src={booking.image}
              alt={booking.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">

              <h2 className="text-2xl font-semibold mb-2">
                {booking.title}
              </h2>

              <p className="text-gray-600 mb-1">
                📅 Date: {booking.date}
              </p>

              <p className="text-gray-600 mb-1">
                👥 People: {booking.people}
              </p>

              <p className="text-gray-600 mb-1">
                💰 Total: ${booking.total}
              </p>

              <div className="mt-4">

                <span
                  className={`px-4 py-2 rounded-full text-white text-sm
                  
                  ${
                    booking.status === "Confirmed"
                      ? "bg-green-500"
                      : booking.status === "Pending"
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }
                  
                  `}
                >
                  {booking.status}
                </span>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Dashboard;