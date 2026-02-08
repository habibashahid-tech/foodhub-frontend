import { FaPaperPlane } from "react-icons/fa";

const Newsletter = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-10 md:p-16 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            Join Our <span className="text-orange-500">Newsletter</span>
          </h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">
            Subscribe to get updates on new dishes, special offers, and exclusive discounts.
          </p>
          <form className="mt-10 flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
         <input
         type="email"
        placeholder="Enter your email"
        className="flex-1 bg-black border border-white/20 rounded-full px-6 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50 transition"
        />
     <button className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 hover:scale-105 transition transform duration-300 px-8 py-3 rounded-full font-semibold">
      Subscribe <FaPaperPlane className="animate-bounce" />
      </button>
      </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;


