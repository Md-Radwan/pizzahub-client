
import HeroSection from "@/components/home/hero-section";
import FeaturedMenuSection from "@/components/home/featured-menu-section";
import CategoriesSection from "@/components/home/categories-section";
import BenefitsSection from "@/components/home/benefits-section";
import TestimonialsSection from "@/components/home/testimonials-section";

export const metadata = {
  title: "PizzaHub | Fresh Pizza. Happy Moments.",
  description:
    "Discover delicious pizzas from your favorite local restaurants. Explore menus and enjoy a convenient pizza ordering experience with PizzaHub.",
};

export default function HomePage() {
  return (
    <>
      {/* Hero Banner */}
      <HeroSection />

      {/* Featured Pizza Menu */}
      <FeaturedMenuSection />

      {/* Pizza Categories */}
      <CategoriesSection />

      {/* Why Choose PizzaHub */}
      <BenefitsSection />

      {/* Customer Testimonials */}
      <TestimonialsSection />
    </>
  );
}
