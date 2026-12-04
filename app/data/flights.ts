export type Flight = {
  id: number;
  number: string;
  departure: string;
  destination: string;
  time: string;
  airline: string;
  aircraft: string;
  active: boolean;
  seats: number;
  price: number;
};

export const flights: Flight[] = [
  {
    "id": 1,
    "number": "SU-100",
    "departure": "Москва",
    "destination": "Санкт-Петербург",
    "time": "2025-05-10T08:30:00Z",
    "airline": "Аэрофлот",
    "aircraft": "Airbus A320",
    "active": true,
    "seats": 120,
    "price": 4500
  },
  {
    "id": 2,
    "number": "SU-205",
    "departure": "Москва",
    "destination": "Сочи",
    "time": "2025-05-11T14:00:00Z",
    "airline": "Аэрофлот",
    "aircraft": "Airbus A320",
    "active": true,
    "seats": 45,
    "price": 7800
  },
  {
    "id": 3,
    "number": "S7-310",
    "departure": "Казань",
    "destination": "Новосибирск",
    "time": "2025-05-12T06:15:00Z",
    "airline": "S7 Airlines",
    "aircraft": "Boeing 737-800",
    "active": false,
    "seats": 0,
    "price": 6200
  },
  {
    "id": 4,
    "number": "EK-412",
    "departure": "Дубай",
    "destination": "Москва",
    "time": "2025-05-13T18:45:00Z",
    "airline": "Emirates",
    "aircraft": "Airbus A380",
    "active": true,
    "seats": 78,
    "price": 53000
  },
  {
    "id": 5,
    "number": "LH-518",
    "departure": "Франкфурт",
    "destination": "Москва",
    "time": "2025-05-14T21:10:00Z",
    "airline": "Lufthansa",
    "aircraft": "Boeing 747-8",
    "active": true,
    "seats": 12,
    "price": 41000
  },
  {
    "id": 6,
    "number": "SU-777",
    "departure": "Москва",
    "destination": "Владивосток",
    "time": "2025-05-15T11:00:00Z",
    "airline": "Аэрофлот",
    "aircraft": "Airbus A320",
    "active": true,
    "seats": 95,
    "price": 18500
  },
];

export function departureTime(flight: Flight) {
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: "UTC", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit",
  }).format(new Date(flight.time));
}
