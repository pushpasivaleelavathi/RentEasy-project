
import { db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

// OLD LOCAL STORAGE KEYS
const STORAGE_KEYS = [
  "users",
  "currentUser",
  "properties",
  "bookings",
  "ownerProperties",
  "ownerBookings",
  "ownerPayments",
  "sharedMessages",
  "ownerNotifications",
  "tenantNotifications",
  "ownerReviews",
  "tenantReviews",
  "ownerTenants"
];

// COMMON STORAGE FUNCTIONS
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

// Remove password fields before migration
const removePasswords = (value) => {
  if (Array.isArray(value)) {
    return value.map(removePasswords);
  }

  if (value && typeof value === "object") {
    const cleaned = {};

    Object.entries(value).forEach(([key, item]) => {
      if (/password|confirmPassword/i.test(key)) return;
      cleaned[key] = removePasswords(item);
    });

    return cleaned;
  }

  return value;
};

// AUTOMATIC LOCAL STORAGE MIGRATION
export const migrateLocalStorageToFirebase = async (uid) => {
  if (!uid) {
    throw new Error("User is not logged in.");
  }

  const statusRef = doc(db, "users", uid, "migrationStatus", "localStorage");
  const statusSnap = await getDoc(statusRef);

  if (statusSnap.exists() && statusSnap.data().completed === true) {
    return { success: true, alreadyMigrated: true };
  }

  for (const key of STORAGE_KEYS) {
    const rawData = localStorage.getItem(key);

    if (rawData === null) continue;

    let parsedData;

    try {
      parsedData = JSON.parse(rawData);
    } catch (error) {
      console.error(`Invalid LocalStorage data: ${key}`, error);
      continue;
    }

    const safeData = removePasswords(parsedData);
    const records = Array.isArray(safeData) ? safeData : [safeData];

    // Upload in chunks to avoid large Firestore documents
    const chunkSize = 100;

    if (records.length === 0) {
      const chunkRef = doc(
        db,
        "users",
        uid,
        "legacyData",
        `${key}_0`
      );

      await setDoc(chunkRef, {
        key,
        chunkIndex: 0,
        data: []
      });
    }

    for (let i = 0; i < records.length; i += chunkSize) {
      const chunk = records.slice(i, i + chunkSize);
      const chunkIndex = Math.floor(i / chunkSize);

      const chunkRef = doc(
        db,
        "users",
        uid,
        "legacyData",
        `${key}_${chunkIndex}`
      );

      await setDoc(chunkRef, {
        key,
        chunkIndex,
        data: chunk
      });
    }
  }

  await setDoc(statusRef, {
    completed: true,
    completedAt: new Date().toISOString()
  });

  return { success: true, alreadyMigrated: false };
};

// USERS
export const getUsers = () => getData("users");
export const saveUsers = (users) => saveData("users", users);

export const getCurrentUser = () => getData("currentUser", null);
export const saveCurrentUser = (user) => saveData("currentUser", user);

// PROPERTIES
export const getProperties = () => getData("properties");
export const saveProperties = (data) => saveData("properties", data);

export const getOwnerProperties = () => getData("ownerProperties");
export const saveOwnerProperties = (data) => saveData("ownerProperties", data);

// BOOKINGS
export const getBookings = () => getData("bookings");
export const saveBookings = (data) => saveData("bookings", data);

export const getOwnerBookings = () => getData("ownerBookings");
export const saveOwnerBookings = (data) => saveData("ownerBookings", data);

// TENANTS
export const getOwnerTenants = () => getData("ownerTenants");
export const saveOwnerTenants = (data) => saveData("ownerTenants", data);

// MESSAGES
export const getMessages = () => getData("sharedMessages");
export const saveMessages = (data) => saveData("sharedMessages", data);

// NOTIFICATIONS
export const getOwnerNotifications = () => getData("ownerNotifications");
export const saveOwnerNotifications = (data) => saveData("ownerNotifications", data);

export const getTenantNotifications = () => getData("tenantNotifications");
export const saveTenantNotifications = (data) => saveData("tenantNotifications", data);

// PAYMENTS
export const getPayments = () => getData("ownerPayments");
export const savePayments = (data) => saveData("ownerPayments", data);

// REVIEWS
export const getOwnerReviews = () => getData("ownerReviews");
export const saveOwnerReviews = (data) => saveData("ownerReviews", data);

export const getTenantReviews = () => getData("tenantReviews");
export const saveTenantReviews = (data) => saveData("tenantReviews", data);
