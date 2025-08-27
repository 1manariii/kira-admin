import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("", "routes/main.tsx"),
  route("clients/", "routes/clients.tsx"),
  route("registration/", "routes/registration.tsx"),
  route("info_and_help/", "routes/info-and-help.tsx"),
  route("terms_of_use/", "routes/terms-of-use.tsx"),
  route("privacy_policy/", "routes/privacy-policy.tsx"),
  route("*", "routes/test.tsx"),
] satisfies RouteConfig;
