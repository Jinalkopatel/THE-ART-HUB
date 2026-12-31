export default function About() {
 
  return (

    <div className="bg-[#FFF3E5] text-[#642D16] overflow-hidden">

      {/* HERO */}
      <section className="px-6 md:px-16 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-[#873B17] tracking-[5px] uppercase text-sm mb-6">
              The Art Hub • Since Creativity Began
            </p>

            <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-7">
              Not Just Art.
              <br />
              <span className="italic text-[#BD6637]">
                A Feeling.
              </span>
            </h1>

            <p className="text-lg leading-8 max-w-lg text-[#642D16]/80">
              We believe every handmade creation has a soul.
              Every little detail, every colour and every
              design carries a story worth sharing.
            </p>

            <div className="mt-9">
              <a
                href="/categories"
                className="inline-block bg-[#873B17] text-white px-8 py-4 rounded-full hover:bg-[#BD6637] transition"
              >
                Explore Our Collection →
              </a>
            </div>
          </div>

          <div className="relative">
            <img
              src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwfRnzcviY15wvdZJhp0mvH5pNeRH3OzrZU2Z51Hfcsd0NVa-KRFvasuP4&s=10'
              alt="Creative art and handmade craft"
              className="w-full h-100 object-cover rounded-t-full rounded-b-2xl"
            />

            <div className="absolute -bottom-7 -left-5 md:-left-10 bg-[#FFE8D0] p-6 rounded-2xl shadow-xl max-w-52.5">
              <p className="font-serif text-2xl italic">
                Made with love.
              </p>
              <p className="text-sm mt-2">
                Inspired by creativity.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* BRAND STORY */}
      <section className="bg-[#FFE8D0] px-6 md:px-16 py-20 mt-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://cdn.moolwan.com/e8fb5a5b-d874-4266-b1c9-83c2c468d954.webp"
              alt="Artistic handmade creations"
              className="h-64 w-full object-cover mt-0 rounded-2xl "
            />

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRutKEnpaESUXKBefP3d2qGmx1eGJh-5Ku3FICZ9iIO0LtYhFzJtcbr-V4&s=10"
              alt="Handmade pottery"
              className="h-64 w-full object-cover rounded-2xl mt-10"
            />
          </div>

          <div>
            <p className="uppercase tracking-[4px] text-sm text-[#BD6637] mb-4">
              Our Story
            </p>

            <h2 className="font-serif text-4xl md:text-5xl mb-7">
              Where Imagination
              <span className="italic"> Becomes Art</span>
            </h2>

            <p className="leading-8 text-[#642D16]/80 mb-5">
              The Art Hub is a creative space for people who
              appreciate the beauty of handmade things.
              We bring together art, tradition and modern
              creativity in one place.
            </p>

            <p className="leading-8 text-[#642D16]/80">
              From delicate handmade jewellery to beautiful
              pottery, textiles, gifts, crafts and paintings,
              our collection celebrates the charm of artistic
              expression.
            </p>
          </div>

        </div>
      </section>

      {/* WHAT MAKES US SPECIAL */}
      <section className="px-6 md:px-16 py-24">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="uppercase tracking-[4px] text-sm text-[#BD6637] mb-4">
              Our Philosophy
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              The Beauty Is In The Details
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">

            <div className="border border-[#873B17]/30 p-8 rounded-2xl hover:bg-[#FFE8D0] transition">
              <span className="text-4xl">✿</span>
              <h3 className="font-serif text-2xl mt-6 mb-4">
                Creativity
              </h3>
              <p className="leading-7 text-[#642D16]/75">
                Unique designs that celebrate imagination
                and artistic expression.
              </p>
            </div>

            <div className="border border-[#873B17]/30 p-8 rounded-2xl hover:bg-[#FFE8D0] transition">
              <span className="text-4xl">♡</span>
              <h3 className="font-serif text-2xl mt-6 mb-4">
                Passion
              </h3>
              <p className="leading-7 text-[#642D16]/75">
                We celebrate the care and love behind
                every handmade creation.
              </p>
            </div>

            <div className="border border-[#873B17]/30 p-8 rounded-2xl hover:bg-[#FFE8D0] transition">
              <span className="text-4xl">✧</span>
              <h3 className="font-serif text-2xl mt-6 mb-4">
                Originality
              </h3>
              <p className="leading-7 text-[#642D16]/75">
                We love pieces that express individuality
                and tell their own story.
              </p>
            </div>

          </div>
        </div>
</section>

    </div>
  );
}