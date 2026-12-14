
import {
  Leaf,
  Store,
  ShoppingBag,
  HeartHandshake,
} from "lucide-react";

const benefits = [
  {
    id: 1,
    icon: Leaf,
    title: "Fresh & Quality Ingredients",
    description:
      "Discover delicious pizzas prepared with carefully selected ingredients and amazing flavors.",
  },
  {
    id: 2,
    icon: Store,
    title: "Local Restaurant Partners",
    description:
      "Explore diverse pizza menus from neighborhood restaurants in one convenient platform.",
  },
  {
    id: 3,
    icon: ShoppingBag,
    title: "Easy Online Ordering",
    description:
      "Browse menus, discover new favorites, and submit your order requests with ease.",
  },
  {
    id: 4,
    icon: HeartHandshake,
    title: "A Better Food Experience",
    description:
      "Connect with restaurants and enjoy a simple, organized way to discover your favorite pizzas.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="bg-[#FFF8EE] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">

          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D94332]">
            The PizzaHub Difference
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#282522] sm:text-4xl">
            Why Choose PizzaHub?
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#817A71] sm:text-base">
            Everything you need to discover great pizza
            restaurants and enjoy a better ordering experience.
          </p>

        </div>

        {/* Benefits Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.id}
                className="rounded-2xl border border-[#EEE6DC] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#39271B]/5"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E9] text-[#D94332]">
                  <Icon size={26} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#282522]">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#817A71]">
                  {benefit.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}
