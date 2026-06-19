import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [reservations, setReservations] = useState([]);
  const [orders, setOrders] = useState([]);

  // GET RESERVATIONS
  useEffect(() => {
    fetch("http://localhost:5000/api/reservations")
      .then((res) => res.json())
      .then((data) => setReservations(data))
      .catch((err) => console.log(err));
  }, []);

  // GET ORDERS
  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.log(err));
  }, []);

  // DELETE RESERVATION (MongoDB)
  const deleteReservation = async (id) => {
    try {
      await fetch(
        `http://localhost:5000/api/reservations/${id}`,
        {
          method: "DELETE",
        }
      );

      setReservations((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };



  return (
    <div className="p-6 text-black space-y-10 bg-black">

      {/* RESERVATIONS */}
      <div>
        <h2 className="text-2xl text-orange-500 font-bold mb-4">
          Reservations
        </h2>

        <table className="w-full border border-white/10">
          <thead className="bg-orange-500 text-white">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Date</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {reservations.map((item) => (
              <tr key={item._id} className="text-white border-t border-white/10">
                <td className="p-3">{item.name}</td>
                <td className="p-3">{item.email}</td>
                <td className="p-3">{item.date}</td>
                <td className="p-3">
                  <button
                    onClick={() => deleteReservation(item._id)}
                    className="bg-red-500 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


    </div>
  );
};

export default Dashboard;