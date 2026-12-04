import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Бортовой журнал · Учёт авиарейсов",
  description: "Учебный реестр пассажирских рейсов, авиакомпаний и воздушных судов.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>
    <a className="skip" href="#content">Перейти к содержанию</a>
    <header><Link className="brand" href="/"><b aria-hidden="true">↗</b> Бортовой журнал</Link>
      <nav aria-label="Основная навигация"><Link href="/products">Рейсы</Link><Link href="/about">О приложении</Link></nav>
    </header>
    <main id="content">{children}</main>
    <footer>Web-технологии <span>Лабораторная работа № 11</span></footer>
  </body></html>;
}
