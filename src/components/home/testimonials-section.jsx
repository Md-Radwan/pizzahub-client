
import {
  Star,
  Quote,
} from "lucide-react";

import { testimonials } from "@/data/home-data";

export default function TestimonialsSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">

          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D94332]">
            Happy Pizza Lovers
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#282522] sm:text-4xl">
            What Our Customers Say
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#817A71] sm:text-base">
            Hear what people love about discovering
            their favorite pizza spots through PizzaHub.
          </p>

        </div>

        {/* Testimonial Cards */}
        <div className="grid gap-6 md:grid-cols-3">

          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="relative rounded-2xl border border-[#EEE6DC] bg-[#FFFDF9] p-7"
            >

              <Quote
                size={35}
                className="absolute right-6 top-6 text-[#F3A847]/30"
              />

              {/* Rating */}
              <div className="flex items-center gap-1">

                {Array.from({ length: testimonial.rating }).map(
                  (_, index) => (
                    <Star
                      key={index}
                      size={16}
                      fill="currentColor"
                      className="text-[#F3A847]"
                    />
                  )
                )}

              </div>

              {/* Review */}
              <p className="mt-6 min-h-[100px] text-sm leading-7 text-[#625D56]">
                {testimonial.review}
              </p>

              {/* Customer Info */}
              <div className="mt-7 flex items-center gap-3 border-t border-[#EEE6DC] pt-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FCE6DF] text-sm font-bold text-[#B92F20]">
                  {testimonial.avatar}
                </div>

                <div>

                  <h3 className="text-sm font-bold text-[#282522]">
                    {testimonial.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#918980]">
                    {testimonial.location}
                  </p>

                </div>

              </div>

            </article>
          ))}

        </div>

        <p className="mt-6 text-center text-xs text-[#999188]">
          Sample testimonials for design preview.
        </p>

      </div>

    </section>
  );
}
