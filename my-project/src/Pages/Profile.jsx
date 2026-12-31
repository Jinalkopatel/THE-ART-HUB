
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  UserRound, ShoppingCart, Heart, ShoppingBag,
  LogOut, Edit, MapPin, Mail, Phone, Map,
  X, Save, Camera, Plus, Trash2, Home,
  Briefcase, CheckCircle, Palette
} from "lucide-react";

export default function Profile() {

  // LOAD PROFILE
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("artHubUser")) || {
      name: "Jinal Patel",
      email: "jinal@example.com",
      phone: "",
      city: "",
      photo: ""
    };
  });

  // PROFILE STATES
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);
  const [photoError, setPhotoError] = useState("");

  const fileInputRef = useRef(null);

  // ADDRESS STATES
  const [addresses, setAddresses] = useState(() => {
    return JSON.parse(localStorage.getItem("artHubAddresses")) || [];
  });

  const emptyAddress = {
    name: "",
    phone: "",
    house: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    type: "Home"
  };

  const [addressForm, setAddressForm] = useState(emptyAddress);
  const [isAddressOpen, setIsAddressOpen] = useState(false);
  const [editAddressId, setEditAddressId] = useState(null);

  // SAVE PROFILE
  const handleSaveProfile = (e) => {
    e.preventDefault();

    try {
      localStorage.setItem("artHubUser", JSON.stringify(formData));
      setUser(formData);
      setIsEditing(false);
      setPhotoError("");
    } catch {
      setPhotoError("Unable to save. Please choose a smaller photo.");
    }
  };

  // PROFILE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // UPLOAD PROFILE PHOTO
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setPhotoError("Photo must be smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setFormData(prev => ({
        ...prev,
        photo: reader.result
      }));

      setUser(prev => {
        const updated = {
          ...prev,
          photo: reader.result
        };

        try {
          localStorage.setItem("artHubUser", JSON.stringify(updated));
          setPhotoError("");
        } catch {
          setPhotoError("Unable to save this photo.");
        }

        return updated;
      });
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // REMOVE PROFILE PHOTO
  const removePhoto = () => {
    const updated = { ...user, photo: "" };

    try {
      localStorage.setItem("artHubUser", JSON.stringify(updated));
      setUser(updated);
      setFormData(updated);
      setPhotoError("");
    } catch {
      setPhotoError("Unable to update photo.");
    }
  };

  // SAVE ADDRESSES
  const saveAddresses = (updated) => {
    try {
      localStorage.setItem("artHubAddresses", JSON.stringify(updated));
      setAddresses(updated);
      return true;
    } 
    catch {
      alert("Unable to save address.");
      return false;
    }
  };

  // OPEN ADD ADDRESS FORM
  const openAddAddress = () => {
    setAddressForm(emptyAddress);
    setEditAddressId(null);
    setIsAddressOpen(true);
  };

  // OPEN EDIT ADDRESS FORM
  const openEditAddress = (address) => {
    setAddressForm(address);
    setEditAddressId(address.id);
    setIsAddressOpen(true);
  };

  // ADDRESS INPUT CHANGE
  const handleAddressChange = (e) => {
    setAddressForm({
      ...addressForm,
      [e.target.name]: e.target.value
    });
  };

  // SAVE ADDRESS
  const handleAddressSave = (e) => {
    e.preventDefault();

    let updated;

    if (editAddressId) {
      updated = addresses.map(item =>
        item.id === editAddressId
          ? { ...addressForm, id: editAddressId }
          : item
      );
    } else {
      updated = [
        ...addresses,
        { ...addressForm, id: Date.now() }
      ];
    }

    if (saveAddresses(updated)) {
      setIsAddressOpen(false);
      setAddressForm(emptyAddress);
    }
  };

  // DELETE ADDRESS
  const deleteAddress = (id) => {
  const updated = addresses.filter(
    item => item.id !== id
  );

  saveAddresses(updated);
};

  return (
    <div className="min-h-screen bg-[#faf7f2] px-4 md:px-10 lg:px-14 py-10">

      {/* HEADER */}
      <div className="mb-10">
        <p className="text-xs tracking-[4px] uppercase text-[#a65320] font-semibold mb-2">
          WELCOME BACK
        </p>

        <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#60371f]">
          My Account
        </h1>

        <p className="text-gray-500 mt-2">
          Your personal space at The Art Hub.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT SIDEBAR */}
        <div className="bg-white rounded-2xl shadow-md border border-[#eee1d5] p-6 h-fit">

          <div className="text-center">

            {/* PROFILE PHOTO */}
            <div className="relative w-32 h-32 mx-auto">

              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#ead5c3] bg-[#f1e5d9] flex items-center justify-center shadow-sm">

                {user.photo ? (
                  <img
                    src={user.photo}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserRound size={60} className="text-[#a65320]" />
                )}

              </div>

              <button
                onClick={() => fileInputRef.current.click()}
                className="absolute bottom-1 right-1 bg-[#a65320] text-white p-2.5 rounded-full border-4 border-white hover:bg-[#783d1e] transition"
                title="Upload profile photo"
              >
                <Camera size={17} />
              </button>

            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />

            <h2 className="text-2xl font-bold text-[#60371f] mt-5">
              {user.name}
            </h2>

            <p className="text-gray-500 text-sm mt-1 break-all">
              {user.email}
            </p>

            {user.photo && (
              <button
                onClick={removePhoto}
                className="text-xs text-red-500 mt-2 hover:underline"
              >
                Remove Photo
              </button>
            )}

            {photoError && (
              <p className="text-red-500 text-xs mt-2">
                {photoError}
              </p>
            )}

            <button
              onClick={() => {
                setFormData(user);
                setIsEditing(true);
              }}
              className="mt-5 bg-[#a65320] text-white px-7 py-2.5 rounded-full hover:bg-[#783d1e] transition flex items-center gap-2 mx-auto"
            >
              <Edit size={16} />
              Edit Profile
            </button>

          </div>

          {/* MENU */}
          <div className="border-t border-[#eadfd5] mt-8 pt-6">

            <h3 className="font-bold text-[#60371f] mb-4 text-lg">
              My Account
            </h3>

            <div className="flex flex-col gap-2">

              <Link
                to="/Profile"
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#faf0e8] text-[#a65320] font-semibold"
              >
                <UserRound size={19} /> My Profile
              </Link>

              <Link
                to="/Cart"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-[#faf3ec] hover:text-[#a65320] transition"
              >
                <ShoppingCart size={19} /> My Cart
              </Link>

              <Link
                to="/Wishlist"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-[#faf3ec] hover:text-[#a65320] transition"
              >
                <Heart size={19} /> My Wishlist
              </Link>

              {/* <Link
                to="/Shop"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-[#faf3ec] hover:text-[#a65320] transition"
              >
                <ShoppingBag size={19} /> Continue Shopping
              </Link> */}

              <Link
                to="/Login"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition border-t border-[#eadfd5] mt-2"
              >
                <LogOut size={19} /> Logout
              </Link>

            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-2 space-y-7">

          {/* OVERVIEW */}
          <div className="bg-white rounded-2xl shadow-md border border-[#eee1d5] p-6 md:p-7">

            <h2 className="text-2xl font-bold text-[#60371f]">
              Account Overview
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Everything you need, in one place.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">

              <Link to="/Cart" className="bg-[#faf3ec] p-6 rounded-xl text-center hover:shadow-lg hover:-translate-y-1 transition">
                <ShoppingCart size={30} className="mx-auto text-[#a65320]" />
                <h3 className="font-bold text-[#60371f] mt-3">My Cart</h3>
                <p className="text-sm text-gray-500 mt-1">View Items</p>
              </Link>

              <Link to="/Wishlist" className="bg-[#faf3ec] p-6 rounded-xl text-center hover:shadow-lg hover:-translate-y-1 transition">
                <Heart size={30} className="mx-auto text-[#a65320]" />
                <h3 className="font-bold text-[#60371f] mt-3">Wishlist</h3>
                <p className="text-sm text-gray-500 mt-1">Saved Items</p>
              </Link>

              <Link to="/Shop" className="bg-[#faf3ec] p-6 rounded-xl text-center hover:shadow-lg hover:-translate-y-1 transition">
                <ShoppingBag size={19} className="mx-auto text-[#a65320]" /> 
                <h3 className="font-bold text-[#60371f] mt-3">Explore</h3>
                <p className="text-sm text-gray-500 mt-1">Our Collection</p>
              </Link>

            </div>
          </div>

          {/* PERSONAL INFORMATION */}
          <div className="bg-white rounded-2xl shadow-md border border-[#eee1d5] p-6 md:p-7">

            <div className="flex justify-between items-center mb-7">
              <div>
                <h2 className="text-2xl font-bold text-[#60371f]">
                  Personal Information
                </h2>
                <p className="text-gray-500 text-sm mt-2">
                  Your personal account details.
                </p>
              </div>

              <button
                onClick={() => {
                  setFormData(user);
                  setIsEditing(true);
                }}
                className="flex items-center gap-2 text-[#a65320] font-semibold hover:underline"
              >
                <Edit size={16} /> Edit
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">

              {[
                { label: "Full Name", value: user.name, icon: UserRound },
                { label: "Email Address", value: user.email, icon: Mail },
                { label: "Phone Number", value: user.phone || "Not Added", icon: Phone },
                { label: "City", value: user.city || "Not Added", icon: Map }
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={index}>
                    <p className="text-sm text-gray-400 flex items-center gap-2">
                      <Icon size={16} /> {item.label}
                    </p>
                    <p className="font-semibold text-[#60371f] mt-2 break-all">
                      {item.value}
                    </p>
                  </div>
                );
              })}

            </div>
          </div>

          {/* ADDRESS SECTION */}
          <div className="bg-white rounded-2xl shadow-md border border-[#eee1d5] p-6 md:p-7">

            <div className="flex flex-wrap justify-between items-center gap-4">

              <div>
                <h2 className="text-2xl font-bold text-[#60371f]">
                  My Address
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  Manage your delivery addresses.
                </p>
              </div>

              <button
                onClick={openAddAddress}
                className="bg-[#a65320] text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-[#783d1e] transition"
              >
                <Plus size={18} />
                Add Address
              </button>

            </div>

            {/* ADDRESS LIST */}
            {addresses.length === 0 ? (

              <div className="mt-7 bg-[#faf3ec] rounded-xl p-8 text-center border border-dashed border-[#d9bda6]">

                <MapPin size={42} className="mx-auto text-[#a65320]" />

                <h3 className="font-bold text-[#60371f] mt-4">
                  No Address Added Yet
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  Add your delivery address to make shopping easier.
                </p>

                <button
                  onClick={openAddAddress}
                  className="mt-5 text-[#a65320] font-semibold hover:underline"
                >
                  + Add Your First Address
                </button>

              </div>

            ) : (

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-7">

                {addresses.map(address => (

                  <div
                    key={address.id}
                    className="bg-[#faf7f2] rounded-xl p-5 border border-[#eadfd5] hover:shadow-md transition"
                  >

                    <div className="flex justify-between items-center">

                      <div className="flex items-center gap-2 text-[#a65320] font-bold">
                        {address.type === "Home" ? (
                          <Home size={19} />
                        ) : (
                          <Briefcase size={19} />
                        )}

                        {address.type}
                      </div>

                      <CheckCircle size={19} className="text-green-600" />

                    </div>

                    <h3 className="font-bold text-[#60371f] mt-4">
                      {address.name}
                    </h3>

                    <p className="text-gray-500 text-sm mt-2 leading-6">
                      {address.house}, {address.street},
                      {" "}{address.city}, {address.state} - {address.pincode}
                    </p>

                    <p className="text-gray-600 text-sm mt-3 flex items-center gap-2">
                      <Phone size={15} />
                      {address.phone}
                    </p>

                    <div className="border-t border-[#eadfd5] mt-5 pt-4 flex gap-5">

                      <button
                        onClick={() => openEditAddress(address)}
                        className="flex items-center gap-2 text-[#a65320] text-sm font-semibold hover:underline"
                      >
                        <Edit size={15} /> Edit
                      </button>

                      <button
                        onClick={() => deleteAddress(address.id)}
                        className="flex items-center gap-2 text-red-500 text-sm font-semibold hover:underline"
                      >
                        <Trash2 size={15} /> Delete
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>
      </div>

      {/* BOTTOM MESSAGE */}
      <div className="text-center mt-16 border-t border-[#e5d6c8] pt-10">

        <h2 className="text-2xl font-serif font-bold text-[#60371f]">
          Thank You for Being a Part of Art Hub ♡
        </h2>

        <p className="text-gray-500 mt-3">
          Discover beautiful handmade creations made with love.
        </p>

        <Link
          to="/Shop"
          className="inline-block mt-6 bg-[#a65320] text-white px-8 py-3 rounded-full hover:bg-[#783d1e] transition"
        >
          Explore Collection
        </Link>

      </div>

      {/* EDIT PROFILE MODAL */}
      {isEditing && (

        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-6 md:p-8">

            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#60371f]">
                  Edit Profile
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  Update your personal details.
                </p>
              </div>

              <button onClick={() => setIsEditing(false)}>
                <X size={23} className="text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-5">

              {[
                { label: "Full Name", name: "name", type: "text" },
                { label: "Email Address", name: "email", type: "email" },
                { label: "Phone Number", name: "phone", type: "tel" },
                { label: "City", name: "city", type: "text" }
              ].map(field => (

                <div key={field.name}>
                  <label className="block text-sm font-semibold text-[#60371f] mb-2">
                    {field.label}
                  </label>

                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required
                    className="w-full border border-[#e5d6c8] rounded-xl px-4 py-3 outline-none focus:border-[#a65320] focus:ring-2 focus:ring-[#a65320]/10"
                  />
                </div>

              ))}

              {photoError && (
                <p className="text-red-500 text-sm">{photoError}</p>
              )}

              <div className="flex gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 border border-[#e5d6c8] py-3 rounded-xl hover:bg-[#faf3ec]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-[#a65320] text-white py-3 rounded-xl hover:bg-[#783d1e] flex items-center justify-center gap-2"
                >
                  <Save size={17} /> Save Changes
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* ADD / EDIT ADDRESS MODAL */}
      {isAddressOpen && (

        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-6 md:p-8">

            <div className="flex justify-between items-center mb-7">

              <div>
                <h2 className="text-2xl font-bold text-[#60371f]">
                  {editAddressId ? "Edit Address" : "Add New Address"}
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Enter your delivery details.
                </p>
              </div>

              <button
                onClick={() => setIsAddressOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X size={22} />
              </button>

            </div>

            <form onSubmit={handleAddressSave} className="space-y-5">

              {/* NAME AND PHONE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-[#60371f] mb-2">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={addressForm.name}
                    onChange={handleAddressChange}
                    required
                    placeholder="Enter full name"
                    className="w-full border border-[#e5d6c8] rounded-xl px-4 py-3 outline-none focus:border-[#a65320]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#60371f] mb-2">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={addressForm.phone}
                    onChange={handleAddressChange}
                    required
                    pattern="[0-9]{10}"
                    title="Enter a valid 10 digit phone number"
                    placeholder="10 digit number"
                    className="w-full border border-[#e5d6c8] rounded-xl px-4 py-3 outline-none focus:border-[#a65320]"
                  />
                </div>

              </div>

              {/* HOUSE */}
              <div>
                <label className="block text-sm font-semibold text-[#60371f] mb-2">
                  House / Flat / Building *
                </label>

                <input
                  type="text"
                  name="house"
                  value={addressForm.house}
                  onChange={handleAddressChange}
                  required
                  placeholder="House number, building name"
                  className="w-full border border-[#e5d6c8] rounded-xl px-4 py-3 outline-none focus:border-[#a65320]"
                />
              </div>

              {/* STREET */}
              <div>
                <label className="block text-sm font-semibold text-[#60371f] mb-2">
                  Street / Area *
                </label>

                <input
                  type="text"
                  name="street"
                  value={addressForm.street}
                  onChange={handleAddressChange}
                  required
                  placeholder="Enter street or area"
                  className="w-full border border-[#e5d6c8] rounded-xl px-4 py-3 outline-none focus:border-[#a65320]"
                />
              </div>

              {/* CITY STATE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-[#60371f] mb-2">
                    City *
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={addressForm.city}
                    onChange={handleAddressChange}
                    required
                    placeholder="Enter city"
                    className="w-full border border-[#e5d6c8] rounded-xl px-4 py-3 outline-none focus:border-[#a65320]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#60371f] mb-2">
                    State *
                  </label>

                  <input
                    type="text"
                    name="state"
                    value={addressForm.state}
                    onChange={handleAddressChange}
                    required
                    placeholder="Enter state"
                    className="w-full border border-[#e5d6c8] rounded-xl px-4 py-3 outline-none focus:border-[#a65320]"
                  />
                </div>

              </div>

              {/* PINCODE AND TYPE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-[#60371f] mb-2">
                    Pincode *
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    value={addressForm.pincode}
                    onChange={handleAddressChange}
                    required
                    pattern="[0-9]{6}"
                    title="Enter a valid 6 digit pincode"
                    placeholder="6 digit pincode"
                    className="w-full border border-[#e5d6c8] rounded-xl px-4 py-3 outline-none focus:border-[#a65320]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#60371f] mb-2">
                    Address Type *
                  </label>

                  <select
                    name="type"
                    value={addressForm.type}
                    onChange={handleAddressChange}
                    className="w-full border border-[#e5d6c8] rounded-xl px-4 py-3 outline-none focus:border-[#a65320] bg-white"
                  >
                    <option value="Home">Home</option>
                    <option value="Work">Work</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              {/* BUTTONS */}
              <div className="flex gap-3 pt-4">

                <button
                  type="button"
                  onClick={() => setIsAddressOpen(false)}
                  className="flex-1 border border-[#e5d6c8] py-3 rounded-xl hover:bg-[#faf3ec] transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-[#a65320] text-white py-3 rounded-xl hover:bg-[#783d1e] transition flex justify-center items-center gap-2"
                >
                  <Save size={17} />
                  {editAddressId ? "Update Address" : "Save Address"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
