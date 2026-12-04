import { flights } from "../../data/flights";

export function GET() {
  return Response.json(flights);
}
