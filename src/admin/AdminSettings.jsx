
import React, { useState } from "react";
import { useFormik } from "formik";

import {
  Store,
  Bell,
  CreditCard,
  Truck,
  ShieldCheck,
  Save,
  Settings,
  Menu,
  X,
  Lock,
  Palette,
  FileText,
  ChevronRight,
  CheckCircle,
  Clock,
  IndianRupee
} from "lucide-react";

import AdminSidebar from "./AdminSidebar";
import { adminSettingsValidationSchema } from "../validation/validationSchemas";

// DEFAULT SETTINGS
const defaultSettings = {
  store: {
    name: "",
    email: "thearthub@gmail.com",
    phone: "+91 98765 43210",
    address: "Ahmedabad, Gujarat, India"
  },

  notifications: {
    newOrders: true,
    lowStock: true,
    reviews: false,
    customers: true,
    cancellations: true,
    emailAlerts: true
  },

  payments: {
    cod: true,
    upi: true,
    card: false,
    currency: "INR"
  },

  shipping: {
    charge: "50",
    freeLimit: "999",
    deliveryDays: "5",
    stockLimit: "5"
  },

  security: {
    twoFactor: false,
    loginAlerts: true
  },

  appearance: {
    logo: "",
    banner: "",
    maintenance: false,
    darkMode: false
  },

  privacy: {
    privacyPolicy: "",
    terms: "",
    returnPolicy: ""
  },

  general: {
    language: "English",
    timezone: "Asia/Kolkata"
  }
};

// LOAD SAVED SETTINGS
function loadSettings() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("adminSettings") || "{}"
    );

    return {
      store: {
        ...defaultSettings.store,
        ...saved.store
      },

      notifications: {
        ...defaultSettings.notifications,
        ...saved.notifications
      },

      payments: {
        ...defaultSettings.payments,
        ...saved.payments
      },

      shipping: {
        ...defaultSettings.shipping,
        ...saved.shipping
      },

      security: {
        ...defaultSettings.security,
        ...saved.security
      },

      appearance: {
        ...defaultSettings.appearance,
        ...saved.appearance
      },

      privacy: {
        ...defaultSettings.privacy,
        ...saved.privacy
      },

      general: {
        ...defaultSettings.general,
        ...saved.general
      }
    };
  } catch {
    return defaultSettings;
  }
}

// INPUT DESIGN
const inputStyle =
  "w-full border border-[#EEDBC8] rounded-xl px-4 py-3 outline-none focus:border-[#873B12] focus:ring-2 focus:ring-[#873B12]/10 transition bg-white";

// REUSABLE INPUT COMPONENT
const Field = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  type = "text",
  placeholder
}) => (
  <div>
    <label className="block text-sm font-semibold mb-2 text-[#54260E]">
      {label}
    </label>

    <input
      name={name}
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      onBlur={onBlur}
      className={`${inputStyle} ${error ? "border-red-500" : ""}`}
    />

    {error && (
      <p className="text-red-500 text-xs mt-1.5" role="alert">
        {error}
      </p>
    )}
  </div>
);

// TOGGLE COMPONENT
const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={onChange}
    className={`w-12 h-6 rounded-full p-1 transition shrink-0 ${
      checked ? "bg-[#873B12]" : "bg-gray-300"
    }`}
  >
    <span
      className={`block w-4 h-4 bg-white rounded-full transition ${
        checked ? "translate-x-6" : "translate-x-0"
      }`}
    />
  </button>
);

// TOGGLE ROW
const ToggleRow = ({
  title,
  description,
  checked,
  onChange
}) => (
  <div className="flex justify-between items-center gap-4 py-4 border-b border-[#F1E5D8] last:border-0">

    <div>
      <h3 className="font-semibold text-[#54260E]">
        {title}
      </h3>

      <p className="text-sm text-gray-500 mt-1">
        {description}
      </p>
    </div>

    <Toggle checked={checked} onChange={onChange} />

  </div>
);

// SECTION TITLE
const SectionTitle = ({
  icon: Icon,
  title,
  description
}) => (
  <div className="flex items-start gap-3 mb-6">

    <div className="bg-[#F7EBDD] p-3 rounded-xl text-[#873B12]">
      <Icon size={22} />
    </div>

    <div>
      <h2 className="text-lg font-bold text-[#54260E]">
        {title}
      </h2>

      <p className="text-sm text-gray-500 mt-1">
        {description}
      </p>
    </div>

  </div>
);

// MAIN ADMIN SETTINGS COMPONENT
export default function AdminSettings() {

  const [showMenu, setShowMenu] = useState(false);

  const [activeTab, setActiveTab] = useState("general");

  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState("");

  const formik = useFormik({
    initialValues: loadSettings(),
    validationSchema: adminSettingsValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      localStorage.setItem(
        "adminSettings",
        JSON.stringify(values)
      );

      setValidationError("");
      setMessage("Settings saved successfully!");
      setSubmitting(false);

      setTimeout(() => {
        setMessage("");
      }, 3000);
    },
  });

  const settings = formik.values;

  // UPDATE SETTINGS
  const updateSetting = (section, key, value) => {
    formik.setFieldValue(`${section}.${key}`, value);
  };

  // GET NESTED FIELD ERROR WHEN TOUCHED
  const getFieldError = (section, key) => {
    return formik.touched?.[section]?.[key] && formik.errors?.[section]?.[key]
      ? formik.errors[section][key]
      : "";
  };

  // SAVE WITH TAB FOCUS ON FIRST ERROR
  const handleSettingsSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");

    const errors = await formik.validateForm();

    if (Object.keys(errors).length > 0) {
      formik.setTouched({
        store: { name: true, email: true, phone: true, address: true },
        general: { language: true, timezone: true },
        payments: { currency: true },
        shipping: { charge: true, freeLimit: true, deliveryDays: true, stockLimit: true },
        appearance: { logo: true, banner: true },
        privacy: { privacyPolicy: true, terms: true, returnPolicy: true },
      });

      if (errors.store || errors.general) {
        setActiveTab("general");
      } else if (errors.payments) {
        setActiveTab("payments");
      } else if (errors.shipping) {
        setActiveTab("shipping");
      } else if (errors.appearance) {
        setActiveTab("appearance");
      } else if (errors.privacy) {
        setActiveTab("privacy");
      }

      setMessage("");
      setValidationError("Please fix the highlighted validation errors before saving.");
      return;
    }

    formik.handleSubmit(e);
  };

  // SETTINGS MENU
  const tabs = [
    { id: "general", label: "General Settings", icon: Store },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "shipping", label: "Shipping", icon: Truck },
    { id: "security", label: "Security", icon: ShieldCheck },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "privacy", label: "Privacy & Policies", icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex">

      {/* ADMIN SIDEBAR */}

      <div
        className={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 ${
          showMenu ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <AdminSidebar />
      </div>

      {showMenu && (
        <div
          onClick={() => setShowMenu(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      {/* MAIN CONTENT */}

      <main className="flex-1 min-w-0 md:ml-64">

        {/* HEADER */}

        <header className="bg-white border-b border-[#EEDBC8] px-5 md:px-8 py-5 flex items-center justify-between sticky top-0 z-30">

          <div className="flex items-center gap-3">

            <button
              onClick={() => setShowMenu(!showMenu)}
              className="md:hidden text-[#54260E]"
            >
              {showMenu ? <X /> : <Menu />}
            </button>

            <div>
              <h1 className="text-xl md:text-2xl font-bold text-[#54260E]">
                Settings
              </h1>

              <p className="text-xs md:text-sm text-gray-500 mt-1">
                Manage your Art Hub store preferences
              </p>
            </div>

          </div>

          <div className="flex items-center gap-2 text-[#873B12]">
            <Settings size={20} />

            <span className="hidden sm:block text-sm font-semibold">
              Admin Panel
            </span>
          </div>

        </header>

        {/* PAGE CONTENT */}

        <div className="p-4 md:p-8 max-w-7xl mx-auto">

          {/* PAGE INTRO */}

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-[#54260E]">
              Store Settings
            </h2>

            <p className="text-gray-500 mt-2">
              Customize and manage your Art Hub store.
            </p>
          </div>

          {/* SUCCESS MESSAGE */}

          {message && (
            <div className="mb-6 bg-green-50 text-green-700 border border-green-200 rounded-xl p-4 flex items-center gap-2">
              <CheckCircle size={20} />
              {message}
            </div>
          )}

          {/* VALIDATION ERROR SUMMARY */}

          {validationError && (
            <div className="mb-6 bg-red-50 text-red-700 border border-red-200 rounded-xl p-4 text-sm font-medium" role="alert">
              {validationError}
            </div>
          )}

          {/* SETTINGS LAYOUT */}

          <div className="grid lg:grid-cols-[250px_1fr] gap-6">

            {/* SETTINGS NAVIGATION */}

            <aside className="bg-white rounded-2xl border border-[#EEDBC8] p-3 h-fit">

              <h3 className="font-bold text-[#54260E] px-3 py-3">
                Settings Menu
              </h3>

              <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">

                {tabs.map((tab) => {
                  const Icon = tab.icon;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-between gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition whitespace-nowrap ${
                        activeTab === tab.id
                          ? "bg-[#873B12] text-white"
                          : "text-[#54260E] hover:bg-[#F7EBDD]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={19} />
                        {tab.label}
                      </span>

                      {activeTab === tab.id && (
                        <ChevronRight size={17} />
                      )}
                    </button>
                  );
                })}

              </div>

            </aside>

            {/* SETTINGS CONTENT */}

            <form onSubmit={handleSettingsSubmit} noValidate className="min-w-0">

              {/* GENERAL SETTINGS */}

              {activeTab === "general" && (
                <section className="bg-white rounded-2xl p-5 md:p-7 border border-[#EEDBC8] shadow-sm">

                  <SectionTitle
                    icon={Store}
                    title="General Settings"
                    description="Manage your store information and regional preferences."
                  />

                  <div className="grid md:grid-cols-2 gap-5">

                    <Field
                      label="Store Name"
                      name="store.name"
                      placeholder="Enter store name"
                      value={settings.store.name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("store", "name")}
                    />

                    <Field
                      label="Store Email"
                      name="store.email"
                      type="email"
                      value={settings.store.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("store", "email")}
                    />

                    <Field
                      label="Phone Number"
                      name="store.phone"
                      value={settings.store.phone}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("store", "phone")}
                    />

                    <Field
                      label="Store Address"
                      name="store.address"
                      value={settings.store.address}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("store", "address")}
                    />

                    <div>
                      <label className="block text-sm font-semibold mb-2 text-[#54260E]">
                        Language
                      </label>

                      <select
                        value={settings.general.language}
                        onChange={(e) =>
                          updateSetting("general", "language", e.target.value)
                        }
                        className={inputStyle}
                      >
                        <option>English</option>
                        <option>Gujarati</option>
                        <option>Hindi</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2 text-[#54260E]">
                        Time Zone
                      </label>

                      <select
                        value={settings.general.timezone}
                        onChange={(e) =>
                          updateSetting("general", "timezone", e.target.value)
                        }
                        className={inputStyle}
                      >
                        <option value="Asia/Kolkata">India (IST)</option>
                        <option value="UTC">UTC</option>
                      </select>
                    </div>

                  </div>

                  <div className="mt-6 bg-[#FFFAF5] p-4 rounded-xl flex items-center gap-3">

                    <IndianRupee className="text-[#873B12]" />

                    <div>
                      <h3 className="font-semibold text-[#54260E]">
                        Store Currency
                      </h3>

                      <p className="text-sm text-gray-500">
                        Indian Rupee (INR - ₹)
                      </p>
                    </div>

                  </div>

                </section>
              )}

              {/* NOTIFICATION SETTINGS */}

              {activeTab === "notifications" && (
                <section className="bg-white rounded-2xl p-5 md:p-7 border border-[#EEDBC8] shadow-sm">

                  <SectionTitle
                    icon={Bell}
                    title="Notification Settings"
                    description="Choose which store notifications you want to receive."
                  />

                  <ToggleRow
                    title="New Orders"
                    description="Get notified whenever a new order arrives."
                    checked={settings.notifications.newOrders}
                    onChange={() =>
                      updateSetting(
                        "notifications",
                        "newOrders",
                        !settings.notifications.newOrders
                      )
                    }
                  />

                  <ToggleRow
                    title="Low Stock Alert"
                    description="Get notified when product stock is low."
                    checked={settings.notifications.lowStock}
                    onChange={() =>
                      updateSetting(
                        "notifications",
                        "lowStock",
                        !settings.notifications.lowStock
                      )
                    }
                  />

                  <ToggleRow
                    title="Customer Reviews"
                    description="Receive notifications about new customer reviews."
                    checked={settings.notifications.reviews}
                    onChange={() =>
                      updateSetting(
                        "notifications",
                        "reviews",
                        !settings.notifications.reviews
                      )
                    }
                  />

                  <ToggleRow
                    title="New Customers"
                    description="Get notified when customers register."
                    checked={settings.notifications.customers}
                    onChange={() =>
                      updateSetting(
                        "notifications",
                        "customers",
                        !settings.notifications.customers
                      )
                    }
                  />

                  <ToggleRow
                    title="Order Cancellation"
                    description="Receive alerts when an order is cancelled."
                    checked={settings.notifications.cancellations}
                    onChange={() =>
                      updateSetting(
                        "notifications",
                        "cancellations",
                        !settings.notifications.cancellations
                      )
                    }
                  />

                  <ToggleRow
                    title="Email Notifications"
                    description="Enable email notification preferences."
                    checked={settings.notifications.emailAlerts}
                    onChange={() =>
                      updateSetting(
                        "notifications",
                        "emailAlerts",
                        !settings.notifications.emailAlerts
                      )
                    }
                  />

                </section>
              )}

              {/* PAYMENT SETTINGS */}

              {activeTab === "payments" && (
                <section className="bg-white rounded-2xl p-5 md:p-7 border border-[#EEDBC8] shadow-sm">

                  <SectionTitle
                    icon={CreditCard}
                    title="Payment Settings"
                    description="Manage the payment options available to customers."
                  />

                  <ToggleRow
                    title="Cash on Delivery"
                    description="Allow customers to pay when their order arrives."
                    checked={settings.payments.cod}
                    onChange={() =>
                      updateSetting(
                        "payments",
                        "cod",
                        !settings.payments.cod
                      )
                    }
                  />

                  <ToggleRow
                    title="UPI Payment"
                    description="Accept payments through UPI."
                    checked={settings.payments.upi}
                    onChange={() =>
                      updateSetting(
                        "payments",
                        "upi",
                        !settings.payments.upi
                      )
                    }
                  />

                  <ToggleRow
                    title="Card Payment"
                    description="Accept debit and credit card payments."
                    checked={settings.payments.card}
                    onChange={() =>
                      updateSetting(
                        "payments",
                        "card",
                        !settings.payments.card
                      )
                    }
                  />

                  <div className="mt-6">

                    <label className="block text-sm font-semibold mb-2 text-[#54260E]">
                      Currency
                    </label>

                    <select
                      value={settings.payments.currency}
                      onChange={(e) =>
                        updateSetting("payments", "currency", e.target.value)
                      }
                      className={inputStyle}
                    >
                      <option value="INR">
                        INR - Indian Rupee (₹)
                      </option>

                      <option value="USD">
                        USD - US Dollar ($)
                      </option>
                    </select>

                  </div>

                </section>
              )}

              {/* SHIPPING SETTINGS */}

              {activeTab === "shipping" && (
                <section className="bg-white rounded-2xl p-5 md:p-7 border border-[#EEDBC8] shadow-sm">

                  <SectionTitle
                    icon={Truck}
                    title="Shipping Settings"
                    description="Manage delivery charges and stock alerts."
                  />

                  <div className="grid md:grid-cols-2 gap-5">

                    <Field
                      label="Shipping Charge (₹)"
                      name="shipping.charge"
                      type="number"
                      value={settings.shipping.charge}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("shipping", "charge")}
                    />

                    <Field
                      label="Free Shipping Above (₹)"
                      name="shipping.freeLimit"
                      type="number"
                      value={settings.shipping.freeLimit}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("shipping", "freeLimit")}
                    />

                    <Field
                      label="Estimated Delivery Days"
                      name="shipping.deliveryDays"
                      type="number"
                      value={settings.shipping.deliveryDays}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("shipping", "deliveryDays")}
                    />

                    <Field
                      label="Low Stock Alert Quantity"
                      name="shipping.stockLimit"
                      type="number"
                      value={settings.shipping.stockLimit}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("shipping", "stockLimit")}
                    />

                  </div>

                  <div className="mt-6 bg-[#FFFAF5] rounded-xl p-4 flex items-center gap-3">

                    <Clock className="text-[#873B12]" />

                    <div>
                      <h3 className="font-semibold text-[#54260E]">
                        Delivery Information
                      </h3>

                      <p className="text-sm text-gray-500">
                        These values are saved as store preferences.
                      </p>
                    </div>

                  </div>

                </section>
              )}

              {/* SECURITY SETTINGS */}

              {activeTab === "security" && (
                <section className="bg-white rounded-2xl p-5 md:p-7 border border-[#EEDBC8] shadow-sm">

                  <SectionTitle
                    icon={ShieldCheck}
                    title="Security Settings"
                    description="Manage your admin account security preferences."
                  />

                  <ToggleRow
                    title="Two-Factor Authentication"
                    description="Enable an additional verification step for login."
                    checked={settings.security.twoFactor}
                    onChange={() =>
                      updateSetting(
                        "security",
                        "twoFactor",
                        !settings.security.twoFactor
                      )
                    }
                  />

                  <ToggleRow
                    title="Login Alerts"
                    description="Receive alerts about new login activity."
                    checked={settings.security.loginAlerts}
                    onChange={() =>
                      updateSetting(
                        "security",
                        "loginAlerts",
                        !settings.security.loginAlerts
                      )
                    }
                  />

                  <div className="mt-6 border border-[#EEDBC8] rounded-xl p-5">

                    <div className="flex items-center gap-3 mb-4">

                      <div className="bg-[#F7EBDD] p-3 rounded-xl text-[#873B12]">
                        <Lock size={22} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#54260E]">
                          Change Password
                        </h3>

                        <p className="text-sm text-gray-500">
                          Update your admin login password.
                        </p>
                      </div>

                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        alert(
                          "Password change will be connected to your secure backend later."
                        )
                      }
                      className="border border-[#873B12] text-[#873B12] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#873B12] hover:text-white transition"
                    >
                      Change Password
                    </button>

                  </div>

                </section>
              )}

              {/* APPEARANCE SETTINGS */}

              {activeTab === "appearance" && (
                <section className="bg-white rounded-2xl p-5 md:p-7 border border-[#EEDBC8] shadow-sm">

                  <SectionTitle
                    icon={Palette}
                    title="Appearance Settings"
                    description="Manage your website logo, banners and appearance preferences."
                  />

                  <div className="space-y-5">

                    <Field
                      label="Website Logo URL"
                      name="appearance.logo"
                      placeholder="Enter logo image URL"
                      value={settings.appearance.logo}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("appearance", "logo")}
                    />

                    <Field
                      label="Homepage Banner URL"
                      name="appearance.banner"
                      placeholder="Enter banner image URL"
                      value={settings.appearance.banner}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("appearance", "banner")}
                    />

                    {settings.appearance.logo && (
                      <div>
                        <p className="text-sm font-semibold text-[#54260E] mb-2">
                          Logo Preview
                        </p>

                        <img
                          src={settings.appearance.logo}
                          alt="Store logo preview"
                          className="w-28 h-28 object-contain border rounded-xl p-2"
                        />
                      </div>
                    )}

                    {settings.appearance.banner && (
                      <div>
                        <p className="text-sm font-semibold text-[#54260E] mb-2">
                          Banner Preview
                        </p>

                        <img
                          src={settings.appearance.banner}
                          alt="Store banner preview"
                          className="w-full h-40 object-cover rounded-xl border"
                        />
                      </div>
                    )}

                    <ToggleRow
                      title="Maintenance Mode"
                      description="Preference for temporarily disabling customer access."
                      checked={settings.appearance.maintenance}
                      onChange={() =>
                        updateSetting(
                          "appearance",
                          "maintenance",
                          !settings.appearance.maintenance
                        )
                      }
                    />

                    <ToggleRow
                      title="Dark Mode Preference"
                      description="Save your preferred appearance mode."
                      checked={settings.appearance.darkMode}
                      onChange={() =>
                        updateSetting(
                          "appearance",
                          "darkMode",
                          !settings.appearance.darkMode
                        )
                      }
                    />

                  </div>

                </section>
              )}

              {/* PRIVACY SETTINGS */}

              {activeTab === "privacy" && (
                <section className="bg-white rounded-2xl p-5 md:p-7 border border-[#EEDBC8] shadow-sm">

                  <SectionTitle
                    icon={FileText}
                    title="Privacy & Policies"
                    description="Manage the policy page links for your store."
                  />

                  <div className="space-y-5">

                    <Field
                      label="Privacy Policy URL"
                      name="privacy.privacyPolicy"
                      placeholder="Enter privacy policy page URL"
                      value={settings.privacy.privacyPolicy}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("privacy", "privacyPolicy")}
                    />

                    <Field
                      label="Terms & Conditions URL"
                      name="privacy.terms"
                      placeholder="Enter terms and conditions URL"
                      value={settings.privacy.terms}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("privacy", "terms")}
                    />

                    <Field
                      label="Return Policy URL"
                      name="privacy.returnPolicy"
                      placeholder="Enter return policy page URL"
                      value={settings.privacy.returnPolicy}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={getFieldError("privacy", "returnPolicy")}
                    />

                  </div>

                </section>
              )}

              {/* SAVE BUTTON */}

              <div className="flex justify-end mt-6 pb-8">

                <button
                  type="submit"
                  disabled={formik.isSubmitting}
                  className="flex items-center justify-center gap-2 bg-[#873B12] hover:bg-[#54260E] text-white px-7 py-3 rounded-xl font-semibold shadow-md transition disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <Save size={19} />
                  {formik.isSubmitting ? "Saving..." : "Save Settings"}
                </button>

              </div>

            </form>

          </div>

        </div>

      </main>

    </div>
  );
}
