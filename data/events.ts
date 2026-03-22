export interface Event {
  id: string;
  titleKey: string;
  descriptionKey: string;
  date: string;
  time: string;
  location: string;
  badge: string;
  badgeColor: "gold" | "green" | "blue";
  image?: string;
}

export const upcomingEvents: Event[] = [
  {
    id: "handball-training",
    titleKey: "events.handball.title",
    descriptionKey: "events.handball.description",
    date: "Weekly",
    time: "Saturday",
    location: "Cantonments, Accra",
    badge: "SAT Weekly",
    badgeColor: "gold",
    image: "/images/court-action.jpg",
  },
  {
    id: "community-meal",
    titleKey: "events.meal.title",
    descriptionKey: "events.meal.description",
    date: "Monthly",
    time: "1st of month",
    location: "Accra",
    badge: "1st Monthly",
    badgeColor: "green",
    image: "/images/community-meal.jpg",
  },
  {
    id: "paddle-challengers",
    titleKey: "events.paddle.title",
    descriptionKey: "events.paddle.description",
    date: "18. April 2026",
    time: "TBA",
    location: "Berlin",
    badge: "APR 2026",
    badgeColor: "gold",
    image: "/images/padeel.jpeg",
  },
  {
    id: "fundraising-frankfurt",
    titleKey: "events.fundraising.title",
    descriptionKey: "events.fundraising.description",
    date: "June 2026",
    time: "TBA",
    location: "Frankfurt",
    badge: "JUN 2026",
    badgeColor: "blue",
  },
  {
    id: "summer-camp",
    titleKey: "events.camp.title",
    descriptionKey: "events.camp.description",
    date: "August 2026",
    time: "TBA",
    location: "Accra",
    badge: "AUG 2026",
    badgeColor: "green",
  },
];
