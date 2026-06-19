import React, { useEffect, useState } from "react";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  const [formData, setFormData] = useState({
    customer: "",
    items: "",
    total: "",
  });

  // GET ORDERS
  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD ORDER
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        status: "Pending",
      }),
    });

    const newOrder = await res.json();

    setOrders([...orders, newOrder]);

    setFormData({
      customer: "",
      items: "",
      total: "",
    });
  };

  // DELETE ORDER
  const deleteOrder = async (id) => {
    await fetch(`http://localhost:5000/api/orders/${id}`, {
      method: "DELETE",
    });

    setOrders(orders.filter((o) => o._id !== id));
  };

  // UPDATE STATUS
  const updateStatus = async (id, status) => {
    const res = await fetch(
      `http://localhost:5000/api/orders/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );

    const data = await res.json();

    setOrders(
      orders.map((o) =>
        o._id === id ? data : o
      )
    );
  };

  return (
    <div className="text-white p-6 space-y-8">

      {/* TITLE */}
      <h1 className="text-3xl font-bold">
        Order <span className="text-orange-500">Management</span>
      </h1>

      {/* STATS */}
      <div className="bg-zinc-900 p-4 rounded">
        Total Orders:{" "}
        <span className="text-orange-500">
          {orders.length}
        </span>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-6 rounded space-y-3"
      >

        <input
          name="customer"
          placeholder="Customer Name"
          value={formData.customer}
          onChange={handleChange}
          className="w-full p-2 bg-black border rounded"
        />

        <input
          name="items"
          placeholder="Items (Burger, Fries)"
          value={formData.items}
          onChange={handleChange}
          className="w-full p-2 bg-black border rounded"
        />

        <input
          name="total"
          type="number"
          placeholder="Total Price"
          value={formData.total}
          onChange={handleChange}
          className="w-full p-2 bg-black border rounded"
        />

        <button
          className="bg-orange-500 px-4 py-2 rounded"
        >
          Add Order
        </button>

      </form>

      {/* TABLE */}
      <table className="w-full text-left bg-zinc-900 rounded">

        <thead>
          <tr className="border-b border-white/20">
            <th className="p-3">Customer</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {orders.map((o) => (
            <tr key={o._id} className="border-b border-white/10">

              <td className="p-3">{o.customer}</td>
              <td>{o.items}</td>
              <td>${o.total}</td>

              <td>
                <span className="text-orange-400">
                  {o.status}
                </span>
              </td>

              <td className="flex gap-2 p-3">

                <button
                  onClick={() =>
                    updateStatus(o._id, "Pending")
                  }
                  className="bg-yellow-500 px-2 rounded text-black"
                >
                  Pending
                </button>

                <button
                  onClick={() =>
                    updateStatus(o._id, "Delivered")
                  }
                  className="bg-green-500 px-2 rounded"
                >
                  Done
                </button>

                <button
                  onClick={() => deleteOrder(o._id)}
                  className="bg-red-500 px-2 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default Orders;