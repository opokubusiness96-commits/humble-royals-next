import { NextResponse } from "next/server";

const ROLE_LIST_MAP: Record<string, number> = {
  supporter: 2,
  volunteer: 3,
  donor: 4,
  partner: 5,
};

export async function POST(request: Request) {
  try {
    const { email, role } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    const listId = ROLE_LIST_MAP[role?.toLowerCase()] ?? ROLE_LIST_MAP.supporter;

    if (process.env.BREVO_API_KEY) {
      const response = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          includeListIds: [listId],
          templateId: 1,
          redirectionUrl: "https://humbleroyals.org/newsletter/confirmed",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();

        // Brevo returns duplicate_parameter when the contact already exists
        if (errorData.code === "duplicate_parameter") {
          return NextResponse.json({ success: true, alreadySubscribed: true });
        }

        console.error("Brevo API error:", errorData);
        return NextResponse.json(
          { error: "Failed to subscribe" },
          { status: 500 }
        );
      }
    } else {
      console.log("Newsletter signup (no BREVO_API_KEY):", { email, role, listId });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter signup error:", error);
    return NextResponse.json(
      { error: "Failed to subscribe" },
      { status: 500 }
    );
  }
}
