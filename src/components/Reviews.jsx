import client1 from "../assets/climg.jpg";
import client2 from "../assets/climg2.jpg";
import client3 from "../assets/climg3.jpg";

const Reviews = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            What Our <span className="text-orange-500">Customers Say</span>
          </h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">
            Real experiences from people who love our food.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              img: client1,
              name: "Sarah Khan",
              role: "Food Blogger",
              review:
                "Absolutely amazing food and great service. Every dish was fresh and full of flavor.",
            },
            {
              img: client2,
              name: "Ahmed Ali",
              role: "Regular Customer",
              review:
                "Fast delivery and delicious meals. This is my go-to place whenever I'm hungry.",
            },
            {
              img: client3,
              name: "Emily Brown",
              role: "Restaurant Critic",
              review:
                "High-quality ingredients and outstanding taste. Highly recommended!",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-xl p-8 text-center hover:scale-105 transition"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-20 h-20 rounded-full mx-auto object-cover mb-6 border-2 border-orange-500"
              />

              <p className="text-white/70 italic mb-6">
                “{item.review}”
              </p>

              <h3 className="font-semibold">{item.name}</h3>
              <span className="text-sm text-orange-500">
                {item.role}
              </span>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Reviews;
