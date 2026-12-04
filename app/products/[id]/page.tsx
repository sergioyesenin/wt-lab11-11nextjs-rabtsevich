import { notFound } from "next/navigation";
import Link from "next/link";
import { flights, departureTime } from "../../data/flights";

export default async function FlightDetails({ params }: { params: Promise<{id: string}> }) {
  const { id } = await params;
  const flight = flights.find(item => String(item.id) === id);
  if (!flight) notFound();
  const details = [
    ["Вылет (UTC), 2025", departureTime(flight)], ["Авиакомпания", flight.airline],
    ["Самолёт", flight.aircraft], ["Свободно мест", flight.seats],
    ["Цена билета", flight.price.toLocaleString("ru-RU") + " ₽"], ["Статус в реестре", flight.active ? "Активен" : "Неактивен"],
  ];
  return <section><Link href="/products">← Все рейсы</Link><p className="label">Рейс {flight.number}</p>
    <h1 className="route">{flight.departure} → {flight.destination}</h1>
    <dl>{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>;
}
