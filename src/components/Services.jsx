import { FaUtensils, FaTruck, FaLeaf } from "react-icons/fa";

const Services = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our <span className="text-orange-500">Services</span>
          </h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">
            We provide quality food and excellent service to make your experience unforgettable.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
        
          <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center hover:scale-105 transition
          hover:shadow-lg hover:shadow-orange-500/20">
            <FaUtensils className="text-5xl text-orange-500 mx-auto mb-6 hover:rotate-6 transition-transform" />
            <h3 className="text-xl font-semibold mb-3">Fine Dining</h3>
            <p className="text-white/70">
              Enjoy delicious meals prepared by professional chefs using fresh ingredients.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center hover:scale-105 transition
          hover:shadow-lg hover:shadow-orange-500/20">
            <FaTruck className="text-5xl text-orange-500 mx-auto mb-6 hover:rotate-6 transition-transform" />
            <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
            <p className="text-white/70">
              Quick and reliable delivery ensuring your food arrives hot and fresh.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center hover:scale-105 transition
          hover:shadow-lg hover:shadow-orange-500/20">
            <FaLeaf className="text-5xl text-orange-500 mx-auto mb-6 hover:rotate-6 transition-transform" />
            <h3 className="text-xl font-semibold mb-3">Fresh Ingredients</h3>
            <p className="text-white/70">
              We use organic and high-quality ingredients for healthy and tasty meals.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
