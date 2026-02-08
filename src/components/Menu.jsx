import menu1 from "../assets/food1.jpg";
import menu2 from "../assets/food2.jpg";
import menu3 from "../assets/gfood3.jpg";
import menu4 from "../assets/food4.jpg";

const Menu = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our <span className="text-orange-500">Menu</span>
          </h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">
            Discover our most popular dishes made with love and fresh ingredients.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { img: menu1, name: "Cheese Burger", price: "$8.99" },
            { img: menu2, name: "Italian Pizza", price: "$11.99" },
            { img: menu3, name: "Grilled Chicken", price: "$12.49" },
            { img: menu4, name: "Pasta Delight", price: "$9.99" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:scale-105 transition"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-6">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-white/60 text-sm mt-2">
                  Delicious and freshly prepared for you.
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-orange-500 font-bold">
                    {item.price}
                  </span>
                  <button className="bg-orange-500 hover:bg-orange-600 transition px-4 py-2 rounded-full text-sm font-semibold">
                    Order
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Menu;
