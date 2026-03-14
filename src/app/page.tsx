import { redirect } from "next/navigation";

// Корневая страница пока просто отправляет на login.

export default function HomePage() {
  redirect("/login");
}