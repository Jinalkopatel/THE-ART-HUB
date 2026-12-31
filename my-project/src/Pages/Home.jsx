
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

import ProductCard from "../components/ProductCard";
import products from "../data/products";

const categories = [
  { name: "Home Decor", image: "/images/img7.jpg" },
  { name: "Pottery", image: "/images/img3.png" },
  { name: "Gift Pack Material", image: "/images/img4.jpg" },
  { name: "Jewellery", image: "/images/img2.png" },
  { name: "Wooden Crafts", image: "/images/img5.png" },
];

function Home() {

  // Get one actual product from each category
  const featuredProducts = categories.map((category) => {
    return products.find(
      (product) =>
        product.category?.toLowerCase().trim() ===
        category.name.toLowerCase().trim()
    );
  }).filter(Boolean);

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#4d2b19]">

      {/* HERO SECTION */}

      <section className="relative min-h-420px md:min-h-540px flex items-center overflow-hidden">

        <img
          src="/images/art2.png"
          alt="Handmade Art"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient from-[#f5dfc9]/95 via-[#f5dfc9]/75 to-transparent"></div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-16 py-16">

          <div className="max-w-xl">

            <p className="flex items-center gap-2 text-[#873b12] font-semibold mb-4">
              <Sparkles size={18} />
              Discover the Beauty of Handmade
            </p>

            <p className="text-2xl md:text-4xl italic font-serif">
              Welcome to
            </p>

            <h1 className="text-5xl md:text-7xl font-bold font-serif mt-2 mb-5">
              The Art Hub
            </h1>

            <p className="text-base md:text-xl leading-relaxed mb-8">
              Handmade with Love, Just for You ♡
              <br />
              <span className="text-sm md:text-base">
                Explore unique creations made with creativity and care.
              </span>
            </p>

            <Link
              to="/shop"
              className="inline-flex items-center gap-3 bg-[#75472e] text-white px-8 py-3.5 rounded-full font-semibold shadow-lg hover:bg-[#4b2b1a] hover:scale-105 transition duration-300"
            >
              Explore Collection
              <ArrowRight size={19} />
            </Link>

          </div>

        </div>

      </section>


      {/* CATEGORY SECTION */}

      <section className="max-w-7xl mx-auto px-5 py-14">

        <div className="text-center mb-9">

          <p className="text-[#a65320] uppercase tracking-[3px] text-xs font-bold mb-2">
            Find Your Favourite
          </p>

          <h2 className="text-2xl md:text-3xl font-bold font-serif">
            Explore Our Categories
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Beautiful handmade creations for every occasion.
          </p>

        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">

          {categories.map((category) => (

            <Link
              key={category.name}
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 hover:-translate-y-2 border border-[#eee1d4]"
            >

              <div className="overflow-hidden">

                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-36 sm:h-44 object-cover group-hover:scale-110 transition duration-500"
                />

              </div>

              <div className="p-4 text-center">

                <h3 className="font-bold text-sm md:text-base">
                  {category.name}
                </h3>

                <p className="text-[#a65320] text-xs font-semibold mt-2 flex items-center justify-center gap-1">
                  Explore <ArrowRight size={13} />
                </p>

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* FEATURED PRODUCTS */}

      <section className="px-5 md:px-10 lg:px-16 py-16 bg-[#FAF7F0]">

        <div className="flex justify-between items-center mb-10">

          <div>
            <p className="text-[#A65320] uppercase tracking-widest text-sm font-semibold">
              Handpicked For You
            </p>

            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2 text-[#3E291D]">
              Featured Products
            </h2>

            <p className="text-gray-500 mt-3">
              Discover something special for your home.
            </p>
          </div>

          <Link
            to="/Shop"
            className="bg-[#75472e] text-white px-5 md:px-7 py-3 rounded-full font-semibold hover:bg-[#5d3825] transition whitespace-nowrap"
          >
            View All →
          </Link>

        </div>


        {/* ONE PRODUCT FROM EACH CATEGORY */}

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">

          {featuredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

        {featuredProducts.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No featured products available.
          </p>
        )}

      </section>


      {/* BOTTOM BANNER */}

      <section className="max-w-7xl mx-auto px-5 py-14">

        <div className="bg-[#75472e] rounded-3xl px-6 py-12 md:py-16 text-center text-white shadow-lg">

          <Sparkles size={30} className="mx-auto mb-4 text-[#f5d9bd]" />

          <h2 className="text-2xl md:text-4xl font-bold font-serif mb-3">
            Make Every Corner Special
          </h2>

          <p className="text-sm md:text-base text-[#f5dfc9] mb-7">
            Bring home the charm of handmade art and creativity.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#faf7f2] text-[#75472e] px-7 py-3 rounded-full font-bold hover:bg-[#ead7c3] transition"
          >
            Shop Collection <ArrowRight size={17} />
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;
