
import React, { useState } from "react";
import { Search, Heart, ShoppingBag, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [searchText, setSearchText] = useState("");
  const [sortOption, setSortOption] = useState("Featured");

  const {
    addToCart,
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
  } = useCart();

  const navigate = useNavigate();

  const categories = [
    "All Products",
    "Home Decor",
    "Pottery",
    "Gift Pack Material",
    "Jewellery",
    "Wooden Crafts",
  ];

  // ADD TO CART
  const handleAddToCart = (product) => {
    addToCart(product);
  };

  // BUY NOW - DIRECT CHECKOUT
  const handleBuyNow = (product) => {
    navigate("/checkout", {
      state: {
        product: { ...product },
        quantity: 1,
        checkoutMode: "buyNow",
      },
    });
  };


  // CHECK WISHLIST
  const isWishlisted = (productId) => {
    return wishlistItems.some(
      (item) => String(item.id) === String(productId)
    );
  };

  // ADD / REMOVE WISHLIST
  const handleWishlist = (product) => {
    if (isWishlisted(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // FILTER PRODUCTS
  let filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategory === "All Products" ||
      product.category === selectedCategory;

    const matchSearch =
      (product.title || "")
        .toLowerCase()
        .includes(searchText.toLowerCase());

    return matchCategory && matchSearch;
  });

  // SORT PRODUCTS
  if (sortOption === "Price: Low to High") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sortOption === "Price: High to Low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  } else if (sortOption === "Newest") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.id - a.id
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#49372b]">

      {/* HERO SECTION */}
      <section className="bg-[#eee5d7] px-4 sm:px-6 py-12 sm:py-16 text-center">

        <p className="mb-3 text-xs sm:text-sm uppercase tracking-[3px] sm:tracking-[4px] text-[#9b7655]">
          Explore Our Collection
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold">
          Shop Handmade Treasures
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#806b59]">
          Discover beautiful handmade creations crafted with love,
          creativity and tradition.
        </p>

      </section>

      {/* SHOP CONTENT */}
      <section className="mx-auto max-w-7xl px-4 sm:px-5 py-8 sm:py-12">

        {/* SEARCH */}
        <div className="mb-8 sm:mb-10">

          <div className="relative w-full md:max-w-md">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9b806a]"
            />

            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search handmade products..."
              className="w-full rounded-full border border-[#e2d5c5] bg-white py-3 pl-12 pr-5 text-sm sm:text-base outline-none focus:border-[#9b7655]"
            />

          </div>

        </div>

        {/* CATEGORIES */}
        <div className="mb-8 sm:mb-10">

          <div className="flex gap-3 overflow-x-auto pb-3 whitespace-nowrap">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full border border-[#cdbba8] px-4 sm:px-5 py-2 text-xs sm:text-sm transition ${
                  selectedCategory === category
                    ? "bg-[#6f4e37] text-white"
                    : "bg-white text-[#6f4e37] hover:bg-[#6f4e37] hover:text-white"
                }`}
              >
                {category}
              </button>

            ))}

          </div>

        </div>

        {/* PRODUCT HEADING AND SORT */}
        <div className="mb-6 sm:mb-7 flex flex-wrap items-center justify-between gap-3">

          <div>

            <h2 className="text-xl sm:text-2xl font-serif font-semibold">
              Our Products
            </h2>

            <p className="mt-1 text-xs sm:text-sm text-[#907b68]">
              Showing {filteredProducts.length} Products
            </p>

          </div>

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="rounded-lg border border-[#e2d5c5] bg-white px-2 sm:px-3 py-2 text-xs sm:text-sm outline-none"
          >
            <option value="Featured">Featured</option>
            <option value="Price: Low to High">
              Price: Low to High
            </option>
            <option value="Price: High to Low">
              Price: High to Low
            </option>
            <option value="Newest">Newest</option>
          </select>

        </div>

        {/* PRODUCT CARDS */}
        {filteredProducts.length > 0 ? (

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch auto-rows-fr">

            {filteredProducts.map((product) => (

              <div
                key={product.id}
                className="group min-w-0 h-full flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-[#eee4d8] bg-white transition duration-300 hover:shadow-xl"
              >

                {/* PRODUCT IMAGE */}
                <div className="relative h-32 sm:h-48 md:h-56 lg:h-64 shrink-0 overflow-hidden bg-[#eee5d7]">

                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="h-full w-full object-cover cursor-pointer transition duration-500 group-hover:scale-110"
                  />

                  {/* WISHLIST */}
                  <button
                    type="button"
                    onClick={() => handleWishlist(product)}
                    className="absolute right-2 top-2 sm:right-3 sm:top-3 rounded-full bg-white p-1.5 sm:p-2 shadow transition hover:scale-110"
                    aria-label={
                      isWishlisted(product.id)
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                  >
                    <Heart
                      size={16}
                      fill={isWishlisted(product.id) ? "#E53935" : "none"}
                      color={isWishlisted(product.id) ? "#E53935" : "#76543c"}
                    />
                  </button>

                </div>

                {/* PRODUCT DETAILS */}
                <div className="p-2 sm:p-4 flex flex-col flex-1 min-h-220px">

                  <p className="text-[9px] sm:text-xs uppercase tracking-wider text-[#a18469]">
                    {product.category}
                  </p>

                  <h3
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="mt-1 sm:mt-2 text-sm sm:text-base md:text-lg font-semibold line-clamp-2 min-h-40px sm:min-h-56px cursor-pointer hover:text-[#a65320]"
                  >
                    {product.title}
                  </h3>

                  {/* RATING */}
                  <div className="mt-2 flex items-center gap-1 text-[#c28b42]">

                    <Star size={14} fill="currentColor" />

                    <span className="text-xs sm:text-sm text-[#927e6d]">
                      {product.rate ?? product.rating ?? "N/A"}
                    </span>

                  </div>

                  {/* PRICE */}
                  <div className="mt-3">

                    <span className="text-base sm:text-lg md:text-xl font-bold text-[#6f4e37]">
                      ₹{product.price}
                    </span>

                  </div>

                  {/* SUBCATEGORY */}
                  <p className="mt-2 text-xs text-[#927e6d] line-clamp-1">
                    {product.subCategory}
                  </p>

                  {/* CART BUTTONS */}
                  <div className="mt-auto pt-4 grid grid-cols-2 gap-2 w-full">

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className="w-full min-w-0 h-10 flex items-center justify-center gap-1 rounded-xl bg-[#6f4e37] text-white px-1 sm:px-2 text-[10px] sm:text-xs md:text-sm font-medium hover:bg-[#49372b] transition duration-300 whitespace-nowrap"
                    >
                      <ShoppingBag size={15} />
                      Add to Cart
                    </button>

                    <button
                      type="button"
                      onClick={() => handleBuyNow(product)}
                      className="w-full min-w-0 h-10 flex items-center justify-center rounded-xl bg-amber-600 text-amber-50 px-1 sm:px-2 text-[10px] sm:text-xs md:text-sm font-medium hover:bg-amber-700 transition duration-300 whitespace-nowrap"
                    >
                      Buy Now
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="py-16 text-center">

            <h3 className="text-xl font-semibold">
              No Products Found!
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another product name or category.
            </p>

          </div>

        )}

      </section>

    </div>
  );
}

export default Shop;
