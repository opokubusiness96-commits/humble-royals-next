import Stripe from "stripe";

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY is not set");
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2026-02-25.clover",
  });
}

export { getStripe };

export const MEMBERSHIP_TIERS = {
  royal: {
    name: "Royal",
    price: 5000,
    priceDisplay: "50",
    currency: "eur",
    interval: "month" as const,
    features: [
      "nameOnWebsite",
      "quarterlyReport",
      "exclusiveEvents",
      "founderCommunication",
      "allMemberBenefits",
    ],
  },
  member: {
    name: "Member",
    price: 1500,
    priceDisplay: "15",
    currency: "eur",
    interval: "month" as const,
    features: [
      "newsletter",
      "communityEvents",
      "membershipCard",
      "annualReport",
      "allSupporterBenefits",
    ],
  },
  supporter: {
    name: "Supporter",
    price: 500,
    priceDisplay: "5",
    currency: "eur",
    interval: "month" as const,
    features: [
      "newsletter",
      "socialThanks",
      "belonging",
      "supportingChange",
    ],
  },
};
