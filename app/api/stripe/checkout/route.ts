import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe, MEMBERSHIP_TIERS } from "@/lib/stripe";

type TierKey = keyof typeof MEMBERSHIP_TIERS;

export async function POST(request: Request) {
  try {
    const { tier, locale } = (await request.json()) as {
      tier: TierKey;
      locale?: string;
    };

    if (!tier || !MEMBERSHIP_TIERS[tier]) {
      return NextResponse.json(
        { error: "Invalid membership tier" },
        { status: 400 }
      );
    }

    const membership = MEMBERSHIP_TIERS[tier];
    const origin =
      request.headers.get("origin") ?? "https://humbleroyals.org";

    const session = await getStripe().checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      locale: (locale as Stripe.Checkout.SessionCreateParams.Locale) ?? "auto",
      line_items: [
        {
          price_data: {
            currency: membership.currency,
            product_data: {
              name: `Humble Royals — ${membership.name} Membership`,
            },
            unit_amount: membership.price,
            recurring: { interval: membership.interval },
          },
          quantity: 1,
        },
      ],
      metadata: { tier },
      success_url: `${origin}/${locale ?? "en"}/membership/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/${locale ?? "en"}/membership`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
