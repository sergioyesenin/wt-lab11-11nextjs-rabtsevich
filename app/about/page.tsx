import Link from "next/link";

export default function About() {
  return <section><p className="label">Web-технологии / WT-11</p><h1>О приложении</h1>
    <p className="lead">Учебный журнал пассажирских рейсов на React и Next.js. В нём собраны шесть записей из восьмой лабораторной работы за май 2025 года.</p>
    <p>Страница реестра получает данные на сервере через API. У каждого рейса есть отдельная карточка с маршрутом, самолётом, ценой билета и числом свободных мест.</p>
    <Link className="button" href="/api/products">Открыть данные в JSON ↗</Link></section>;
}
