import { Route } from "../+types/root";

export function loader() {
  throw new Response("Page not found", { status: 404 });
}

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "404 - Страница не найдена" },
    { name: "description", content: "404 - Страница не найдена" },
  ];
}

export default function NotFoundPage() {
    return (
        <h1>Test</h1>
    );
}