import ProductCard from "../components/ProductCard";
import type { Flight } from "../data/flights";

export const dynamic = "force-dynamic";

export default async function Products() {
  const port = process.env.PORT || "3000";
  const response = await fetch(`http://127.0.0.1:${port}/api/products`, { cache: "no-store" });
  if (!response.ok) throw new Error("Не удалось загрузить реестр рейсов");
  const flights: Flight[] = await response.json();
  return <section><p className="label">Архив / Май 2025</p><h1>Реестр рейсов</h1>
    <div className="board">{flights.map(flight => <ProductCard key={flight.id} flight={flight}/>)}</div></section>;
}
