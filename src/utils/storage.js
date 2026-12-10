
// ==========================================
// RENT EASY - CENTRAL STORAGE MANAGEMENT
// ==========================================

// STORAGE KEYS
const USERS_KEY = "users";
const CURRENT_USER_KEY = "currentUser";
const PROPERTIES_KEY = "properties";
const BOOKINGS_KEY = "bookings";

const OWNER_PROPERTIES_KEY = "ownerProperties";
const OWNER_BOOKINGS_KEY = "ownerBookings";
const OWNER_PAYMENTS_KEY = "ownerPayments";

const SHARED_MESSAGES_KEY = "sharedMessages";

const OWNER_NOTIFICATIONS_KEY = "ownerNotifications";
const TENANT_NOTIFICATIONS_KEY = "tenantNotifications";

const OWNER_REVIEWS_KEY = "ownerReviews";
const TENANT_REVIEWS_KEY = "tenantReviews";
const OWNER_TENANTS_KEY = "ownerTenants";


// ==========================================
// COMMON STORAGE FUNCTIONS
// ==========================================

export const getData = (key, fallback = []) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return fallback;
  }
};

export const saveData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error saving ${key}:`, error);
    return false;
  }
};


// ==========================================
// USERS
// ==========================================

export const getUsers = () => getData(USERS_KEY);

export const saveUsers = (users) =>
  saveData(USERS_KEY, users);

export const getCurrentUser = () =>
  getData(CURRENT_USER_KEY, null);

export const saveCurrentUser = (user) =>
  saveData(CURRENT_USER_KEY, user);


// ==========================================
// PROPERTIES
// ==========================================

export const getProperties = () =>
  getData(PROPERTIES_KEY);

export const saveProperties = (properties) =>
  saveData(PROPERTIES_KEY, properties);

export const getOwnerProperties = () =>
  getData(OWNER_PROPERTIES_KEY);

export const saveOwnerProperties = (properties) =>
  saveData(OWNER_PROPERTIES_KEY, properties);


// ==========================================
// BOOKINGS
// ==========================================

export const getBookings = () =>
  getData(BOOKINGS_KEY);

export const saveBookings = (bookings) =>
  saveData(BOOKINGS_KEY, bookings);

export const getOwnerBookings = () =>
  getData(OWNER_BOOKINGS_KEY);

export const saveOwnerBookings = (bookings) =>
  saveData(OWNER_BOOKINGS_KEY, bookings);


// ==========================================
// TENANTS
// ==========================================

export const getOwnerTenants = () =>
  getData(OWNER_TENANTS_KEY);

export const saveOwnerTenants = (tenants) =>
  saveData(OWNER_TENANTS_KEY, tenants);


// ==========================================
// MESSAGES
// ==========================================

export const getMessages = () =>
  getData(SHARED_MESSAGES_KEY);

export const saveMessages = (messages) =>
  saveData(SHARED_MESSAGES_KEY, messages);


// ==========================================
// NOTIFICATIONS
// ==========================================

export const getOwnerNotifications = () =>
  getData(OWNER_NOTIFICATIONS_KEY);

export const saveOwnerNotifications = (notifications) =>
  saveData(OWNER_NOTIFICATIONS_KEY, notifications);

export const getTenantNotifications = () =>
  getData(TENANT_NOTIFICATIONS_KEY);

export const saveTenantNotifications = (notifications) =>
  saveData(TENANT_NOTIFICATIONS_KEY, notifications);


// ==========================================
// PAYMENTS
// ==========================================

export const getPayments = () =>
  getData(OWNER_PAYMENTS_KEY);

export const savePayments = (payments) =>
  saveData(OWNER_PAYMENTS_KEY, payments);


// ==========================================
// REVIEWS
// ==========================================

export const getOwnerReviews = () =>
  getData(OWNER_REVIEWS_KEY);

export const saveOwnerReviews = (reviews) =>
  saveData(OWNER_REVIEWS_KEY, reviews);

export const getTenantReviews = () =>
  getData(TENANT_REVIEWS_KEY);

export const saveTenantReviews = (reviews) =>
  saveData(TENANT_REVIEWS_KEY, reviews);
