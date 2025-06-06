import Cookies from "js-cookie";

export const redirectSubDomain = () => {
  if (typeof window === "undefined") return;
  const isAuthApp = Cookies.get("kira_login");

  const currentHost = window.location.hostname;
  const protocol = window.location.protocol;
  const port = window.location.port ? `:${window.location.port}` : "";

  const isLocalhost =
    currentHost === "localhost" || currentHost.endsWith(".localhost");
  let baseDomain;

  if (isLocalhost) {
    baseDomain = "localhost";
  } else {
    const parts = currentHost.split(".");
    baseDomain = parts.slice(-2).join(".");
  }

  const targetHost = `id.${baseDomain}`;
  const targetPath = isAuthApp ? "/login/" : "/register/";
  const targetUrl = `${protocol}//${targetHost}${port}${targetPath}`;

  window.location.href = targetUrl;
};
