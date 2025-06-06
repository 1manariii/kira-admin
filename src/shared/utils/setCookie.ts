/**
 * Устанавливает cookie с заданным именем, значением и временем жизни.
 *
 * @param {string} name - Имя cookie.
 * @param {string} value - Значение cookie.
 * @param {number} days - Количество дней, в течение которых cookie будет действовать.
 */
export const setCookie = (name: string, value: string, days: number) => {
  const expires = new Date(
    Date.now() + days * 24 * 60 * 60 * 1000
  ).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/`;
};

export const setAllDomainCookie = (
  name: string,
  value: string,
  days: number
) => {
  if (typeof window === "undefined") return;
  const currentDomain = window.location.hostname;
  const domainToSet = currentDomain.startsWith("www.")
    ? currentDomain.slice(4)
    : currentDomain;

  const expires = new Date(
    Date.now() + days * 24 * 60 * 60 * 1000
  ).toUTCString();

  const futureExpiry = expires;

  document.cookie = `${name}=${value}; domain=.${domainToSet}.ru; path=/; ${futureExpiry}; Secure; SameSite=Lax`;

  document.cookie = `${name}=${value}; path=/; ${futureExpiry}; Secure; SameSite=Lax`;
};
