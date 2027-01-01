import * as Yup from "yup";

// Reusable regex patterns
const NAME_REGEX = /^[A-Za-z\s.'-]+$/;
const CITY_STATE_REGEX = /^[A-Za-z\s.-]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const STORE_PHONE_REGEX = /^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$|^\+?\d[\d\s-]{8,14}\d$/;
const PINCODE_REGEX = /^\d{6}$/;

// Common reusable field validators
export const fullNameField = Yup.string()
  .trim()
  .required("Full name is required.")
  .min(2, "Name must be at least 2 characters.")
  .max(60, "Name must be at most 60 characters.")
  .matches(NAME_REGEX, "Name can only contain letters, spaces, and . ' - characters.");

export const emailField = Yup.string()
  .trim()
  .required("Email address is required.")
  .matches(EMAIL_REGEX, "Please enter a valid email address.");

export const phoneField = Yup.string()
  .trim()
  .required("Phone number is required.")
  .matches(INDIAN_MOBILE_REGEX, "Enter a valid 10-digit Indian mobile number (starting with 6-9).");

export const strongPasswordField = Yup.string()
  .required("Password is required.")
  .min(8, "Password must be at least 8 characters.")
  .matches(/[A-Z]/, "Password must contain at least one uppercase letter.")
  .matches(/[a-z]/, "Password must contain at least one lowercase letter.")
  .matches(/\d/, "Password must contain at least one number.")
  .matches(/[@$!%*?&#^()_\-+=]/, "Password must contain at least one special character.");

export const confirmPasswordField = (refName = "password") =>
  Yup.string()
    .required("Please confirm your password.")
    .oneOf([Yup.ref(refName)], "Passwords do not match.");

export const pincodeField = Yup.string()
  .trim()
  .required("Pincode is required.")
  .matches(PINCODE_REGEX, "Enter a valid 6-digit pincode.");

export const cityField = Yup.string()
  .trim()
  .required("City is required.")
  .min(2, "City must be at least 2 characters.")
  .max(50, "City must be at most 50 characters.")
  .matches(CITY_STATE_REGEX, "City can only contain letters and spaces.");

export const stateField = Yup.string()
  .trim()
  .required("State is required.")
  .min(2, "State must be at least 2 characters.")
  .max(50, "State must be at most 50 characters.")
  .matches(CITY_STATE_REGEX, "State can only contain letters and spaces.");

export const optionalUrlField = (label) =>
  Yup.string()
    .trim()
    .test("valid-url", `Please enter a valid ${label} URL (starting with http:// or https://).`, (value) => {
      if (!value) return true;
      try {
        const parsed = new URL(value);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    });

// 1. Login Form
export const loginValidationSchema = Yup.object({
  email: emailField,
  password: Yup.string()
    .required("Password is required.")
    .min(6, "Password must be at least 6 characters."),
  rememberMe: Yup.boolean(),
});

// 2. Register Form
export const registerValidationSchema = Yup.object({
  fullName: fullNameField,
  email: emailField,
  phone: phoneField,
  password: strongPasswordField,
  confirmPassword: confirmPasswordField("password"),
  agreeTerms: Yup.boolean().oneOf(
    [true],
    "Please agree to the Terms & Conditions and Privacy Policy."
  ),
});

// 3. Forgot / Change Password Form
export const forgotPasswordValidationSchema = Yup.object({
  password: strongPasswordField,
  confirmPassword: confirmPasswordField("password"),
});

// 4. Contact Form
export const contactValidationSchema = Yup.object({
  name: fullNameField,
  email: emailField,
  subject: Yup.string()
    .trim()
    .required("Subject is required.")
    .min(3, "Subject must be at least 3 characters.")
    .max(100, "Subject must be at most 100 characters."),
  message: Yup.string()
    .trim()
    .required("Message is required.")
    .min(10, "Message must be at least 10 characters.")
    .max(1000, "Message must be at most 1000 characters."),
});

// 5. Custom Order Request Form
export const customOrderValidationSchema = Yup.object({
  name: fullNameField,
  email: emailField,
  category: Yup.string()
    .required("Please select a product category."),
  color: Yup.string()
    .trim()
    .max(60, "Preferred color must be at most 60 characters."),
  budget: Yup.number()
    .typeError("Please enter a valid budget amount.")
    .required("Budget is required.")
    .positive("Budget must be greater than 0.")
    .integer("Budget must be a whole number."),
  address: Yup.string()
    .trim()
    .required("Delivery address is required.")
    .min(10, "Please enter a complete address (at least 10 characters).")
    .max(300, "Address must be at most 300 characters."),
  description: Yup.string()
    .trim()
    .required("Please describe your custom product idea.")
    .min(10, "Description must be at least 10 characters.")
    .max(1000, "Description must be at most 1000 characters."),
});

// 6. Checkout Form
export const checkoutValidationSchema = Yup.object({
  fullName: fullNameField,
  mobile: phoneField,
  email: emailField,
  address: Yup.string()
    .trim()
    .required("Full address is required.")
    .min(10, "Please enter a complete address (at least 10 characters).")
    .max(300, "Address must be at most 300 characters."),
  city: cityField,
  state: stateField,
  pincode: pincodeField,
  landmark: Yup.string()
    .trim()
    .max(100, "Landmark must be at most 100 characters."),
  saveAddress: Yup.boolean(),
  paymentMethod: Yup.string()
    .oneOf(["UPI", "COD", "CARD"], "Please select a valid payment method.")
    .required("Payment method is required."),
});

// 7. Profile Edit Form
export const profileValidationSchema = Yup.object({
  name: fullNameField,
  email: emailField,
  phone: phoneField,
  city: cityField,
});

// 8. Profile Address Form
export const addressValidationSchema = Yup.object({
  name: fullNameField,
  phone: phoneField,
  house: Yup.string()
    .trim()
    .required("House / Flat / Building is required.")
    .min(2, "Please enter at least 2 characters.")
    .max(100, "Must be at most 100 characters."),
  street: Yup.string()
    .trim()
    .required("Street / Area is required.")
    .min(3, "Please enter at least 3 characters.")
    .max(150, "Must be at most 150 characters."),
  city: cityField,
  state: stateField,
  pincode: pincodeField,
  type: Yup.string()
    .oneOf(["Home", "Work", "Other"], "Please select a valid address type.")
    .required("Address type is required."),
});

// 9. Admin Add Product Form
export const addProductValidationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Product name is required.")
    .min(3, "Product name must be at least 3 characters.")
    .max(100, "Product name must be at most 100 characters."),
  price: Yup.number()
    .typeError("Price must be a valid number.")
    .required("Price is required.")
    .min(1, "Price must be at least ₹1."),
  category: Yup.string()
    .required("Please select a category."),
  image: Yup.mixed()
    .required("Product image is required.")
    .test("fileType", "Please upload a valid image file.", (value) => {
      if (!value) return false;
      return typeof value.type === "string" && value.type.startsWith("image/");
    })
    .test("fileSize", "Image must be smaller than 5 MB.", (value) => {
      if (!value) return false;
      return value.size <= 5 * 1024 * 1024;
    }),
  description: Yup.string()
    .trim()
    .required("Product description is required.")
    .min(10, "Description must be at least 10 characters.")
    .max(1000, "Description must be at most 1000 characters."),
});

// 10. Admin Settings Form
export const adminSettingsValidationSchema = Yup.object({
  store: Yup.object({
    name: Yup.string()
      .trim()
      .required("Store name is required.")
      .min(2, "Store name must be at least 2 characters.")
      .max(100, "Store name must be at most 100 characters."),
    email: emailField,
    phone: Yup.string()
      .trim()
      .required("Phone number is required.")
      .matches(STORE_PHONE_REGEX, "Please enter a valid phone number."),
    address: Yup.string()
      .trim()
      .required("Store address is required.")
      .min(5, "Store address must be at least 5 characters.")
      .max(250, "Store address must be at most 250 characters."),
  }),
  general: Yup.object({
    language: Yup.string().required("Language is required."),
    timezone: Yup.string().required("Time zone is required."),
  }),
  payments: Yup.object({
    currency: Yup.string().required("Currency is required."),
  }),
  shipping: Yup.object({
    charge: Yup.number()
      .typeError("Shipping charge must be a valid number.")
      .required("Shipping charge is required.")
      .min(0, "Shipping charge cannot be negative."),
    freeLimit: Yup.number()
      .typeError("Free shipping limit must be a valid number.")
      .required("Free shipping limit is required.")
      .min(0, "Free shipping limit cannot be negative."),
    deliveryDays: Yup.number()
      .typeError("Estimated delivery days must be a valid number.")
      .required("Estimated delivery days is required.")
      .integer("Must be a whole number of days.")
      .min(1, "Must be at least 1 day.")
      .max(60, "Cannot exceed 60 days."),
    stockLimit: Yup.number()
      .typeError("Low stock alert quantity must be a valid number.")
      .required("Low stock alert quantity is required.")
      .integer("Must be a whole number.")
      .min(0, "Quantity cannot be negative."),
  }),
  appearance: Yup.object({
    logo: optionalUrlField("logo"),
    banner: optionalUrlField("banner"),
  }),
  privacy: Yup.object({
    privacyPolicy: optionalUrlField("privacy policy"),
    terms: optionalUrlField("terms & conditions"),
    returnPolicy: optionalUrlField("return policy"),
  }),
});

// 11. Footer Newsletter Form
export const newsletterValidationSchema = Yup.object({
  email: emailField,
});
