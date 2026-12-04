import Link from "next/link";
import { flights, departureTime } from "./data/flights";

export default function Home() {
  const first = flights[0];
  return <section className="hero">
    <div><p className="label">Web-технологии / WT-11</p><h1>Учёт<br/>авиарейсов</h1>
      <p className="lead">Обзорная работа по Next.js. Маршруты, перевозчики и воздушные суда в одном учебном реестре.</p>
      <Link className="button" href="/products">Открыть реестр <span>→</span></Link>
    </div>
    <article className="ticket"><p className="label">Карточка рейса</p><strong>{first.number}</strong>
      <h2>{first.departure} <span>→</span><br/>{first.destination}</h2>
      <div className="stub"><span>{departureTime(first)} UTC</span><Link href={`/products/${first.id}`}>Подробнее ↗</Link></div>
    </article>
  </section>;
}
