import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("", "routes/main.tsx"),
  // route("main", "routes/main.tsx"),
  // route("ref/:id", "routes/main.tsx"),
  route("search/", "routes/search.tsx"),
  route("suppliers/", "routes/suppliers.tsx"),
  route("suppliers/:name/", "routes/suppliers-detail.tsx"),
  route("agents/", "routes/agents.tsx"),
  // route("/agents/:name", "routes/agents-detail.tsx"),
  route("projects/", "routes/projects.tsx"),
  route("projects/:id/", "routes/projects-detail.tsx"),
  route("for-buyers/", "routes/for-buyers.tsx"),
  route("for-agent/", "routes/for-agents.tsx"),
  route("for-suppliers/", "routes/for-suppliers.tsx"),
  route("terms_of_use/", "routes/terms-of-use.tsx"),
  route("privacy_policy/", "routes/privacy-policy.tsx"),
  // Account
  route("account/profile/", "routes/account/profile.tsx"),
  route("account/tariffs/", "routes/account/tariffs.tsx"),
  route("account/employees/", "routes/account/employees.tsx"),
  route("account/password-change/*", "routes/account/password-change.tsx"),
  route("account/help/", "routes/account/help.tsx"),
  route("account/chat/", "routes/account/chat.tsx"),
  route("account/agent/", "routes/account/agent.tsx"),
  route("account/supplier/", "routes/account/supplier.tsx"),
  route("account/request-suppliers/", "routes/account/request-suppliers.tsx"),
  route("account/sources-statistics/", "routes/account/sources-statistics.tsx"),
  route("*", "pages/not-found/index.tsx")
] satisfies RouteConfig;
