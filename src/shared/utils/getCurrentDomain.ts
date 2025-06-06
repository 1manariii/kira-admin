export const getCurrentDomain = () => {
  if (typeof window === "undefined") return;
  return window.location.protocol + "//" + window.location.hostname;
};
