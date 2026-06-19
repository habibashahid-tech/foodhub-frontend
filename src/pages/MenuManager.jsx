import React, { useState } from "react";

const MenuManager = () => {
  const [menuItems, setMenuItems] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addItem = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.price ||
      !formData.category
    ) {
      alert("Please fill all required fields");
      return;
    }

    const newItem = {
      id: Date.now(),
      ...formData,
    };

    setMenuItems([...menuItems, newItem]);

    setFormData({
      name: "",
      price: "",
      category: "",
      image: "",
      description: "",
    });
  };

  const deleteItem = (id) => {
    setMenuItems(
      menuItems.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">

      <h1 className="text-4xl font-bold mb-8">
        Menu <span className="text-orange-500">Manager</span>
      </h1>

      {/* ADD FORM */}
      <form
        onSubmit={addItem}
        className="bg-white/5 border border-white/10 p-6 rounded-xl space-y-4 mb-8"
      >

        <input
          type="text"
          name="name"
          placeholder="Food Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 bg-black border border-white/20 rounded-lg"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full p-3 bg-black border border-white/20 rounded-lg"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="w-full p-3 bg-black border border-white/20 rounded-lg"
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          className="w-full p-3 bg-black border border-white/20 rounded-lg"
        />

        <textarea
          name="description"
          placeholder="Food Description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          className="w-full p-3 bg-black border border-white/20 rounded-lg"
        />

        <button
          type="submit"
          className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold"
        >
          Add Food Item
        </button>

      </form>

      {/* TABLE */}
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-orange-500">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Price</th>
              <th className="p-3">Category</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>

            {menuItems.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center p-6 text-white/50"
                >
                  No food items added yet
                </td>
              </tr>
            ) : (
              menuItems.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-white/10"
                >
                  <td className="p-3">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>

                  <td className="p-3">{item.name}</td>

                  <td className="p-3 text-orange-400">
                    ${item.price}
                  </td>

                  <td className="p-3">
                    {item.category}
                  </td>

                  <td className="p-3">
                    <button
                      onClick={() =>
                        deleteItem(item.id)
                      }
                      className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default MenuManager;