export const getSiteUrl = () => {
  const envUrl = process.env.NEXT_PUBLIC_APP_URL;

  // Always force correct domain in production
  if (process.env.NODE_ENV === "production") {
    if (!envUrl || envUrl.includes("sslip.io")) {
      console.warn("Invalid staging domain detected in production, forcing production domain.");
      return "https://shivastrasystem.com";
    }
    return envUrl;
  }

  // Development fallback
  return envUrl || "http://localhost:3000";
};

export const getBaseUrl = () => {
  return getSiteUrl();
};
