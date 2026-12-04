import Link from "next/link";
import { departureTime, type Flight } from "../data/flights";

export default function ProductCard({ flight }: { flight: Flight }) {
  return <article className="row">
    <div><small>Рейс</small><b>{flight.number}</b></div>
    <div><h2><Link href={`/products/${flight.id}`}>{flight.departure} → {flight.destination}</Link></h2>
    <small>{flight.airline} · {flight.aircraft}</small></div>
    <div><small>Вылет · UTC</small><time dateTime={flight.time}>{departureTime(flight)}</time></div>
  </article>;
}
