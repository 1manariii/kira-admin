import Cookies from "js-cookie";

export interface ITokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

// Функция для определения опций куки
const getCookieOptions = () => {
  const hostname = window.location.hostname;

  const options: Cookies.CookieAttributes = {
    path: "/",
    secure: window.location.protocol === "https:",
    // sameSite: 'Lax' // Можно добавить для дополнительной безопасности
  };

  // Определяем домен для куки
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    // Для localhost домен не указываем
    console.log("Using localhost settings, no domain set for cookies");
  } else if (hostname.endsWith(".kira.pw") || hostname === "kira.pw") {
    // Важно использовать .kira.pw для всех поддоменов
    options.domain = ".kira.pw";
    console.log("Setting cookie domain to .kira.pw for hostname:", hostname);
  } else if (hostname.endsWith(".kiratest.ru") || hostname === "kiratest.ru") {
    options.domain = ".kiratest.ru";
    console.log(
      "Setting cookie domain to .kiratest.ru for hostname:",
      hostname
    );
  } else {
    console.log(
      "No specific domain rule matched for hostname, cookies will be host-only:",
      hostname
    );
  }
  // Для других доменов domain останется не установленным (куки будут для текущего хоста)

  console.log("Determined cookie options:", options, "for hostname:", hostname);
  return options;
};

export const saveTokensStorage = (data: ITokens) => {
  const options = getCookieOptions();

  try {
    Cookies.set("kira_login", "true", options); // Используется для быстрой проверки UI
    // Устанавливаем access_token в отдельную, не HttpOnly куку
    if (data.access_token) {
      Cookies.set("kira_access_token", data.access_token, options);
    } else {
      // Если access_token нет, удаляем старый, чтобы не было путаницы
      Cookies.remove("kira_access_token", options);
    }
  } catch (error) {
    console.error("[AuthHelpers] Error setting cookies:", error);
  }

  // Диспатчим события, если они нужны для синхронизации состояния в других вкладках/компонентах
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("storage"));
  window.dispatchEvent(new Event("cookiechange"));
};

export const removeTokensStorage = () => {
  const options = getCookieOptions();
  console.log(
    "[AuthHelpers] Attempting to remove tokens. Using options:",
    options
  );
  // Удаляем нашу фронтенд куку с access_token
  Cookies.remove("kira_access_token", options);
  Cookies.remove("kira_login", options);
  // Сервер сам должен будет инвалидировать свою HttpOnly kira_token (refresh_token)
  // или она просто останется до истечения срока, но без access_token будет бесполезна.

  console.log("[AuthHelpers] Cookies after removal:", {
    kira_login: Cookies.get("kira_login"),
    kira_access_token: Cookies.get("kira_access_token"),
    domain: window.location.hostname,
  });

  // Cookies.remove('kira-country'); // Эти куки, вероятно, не связаны с авторизацией, оставляем как есть? Уточнить.
  // Cookies.remove('kira_currency'); // Эти куки, вероятно, не связаны с авторизацией, оставляем как есть? Уточнить.
  // localStorage.removeItem('kira_token'); // Удаляем localStorage

  // Диспатчим события
  window.dispatchEvent(new Event("storage"));
  window.dispatchEvent(new Event("cookiechange"));
};
