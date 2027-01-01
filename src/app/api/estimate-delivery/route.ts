import { NextResponse } from "next/server";

const US_ZIP_REGEX = /^\d{5}(?:-\d{4})?$/;
const CA_POSTAL_REGEX = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d$/i;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = (searchParams.get("code") || "").trim();

  if (!rawCode) {
    return NextResponse.json(
      { serviceable: false, message: "Enter a US ZIP code or Canadian postal code." },
      { status: 400 }
    );
  }

  const isUS = US_ZIP_REGEX.test(rawCode);
  const isCA = CA_POSTAL_REGEX.test(rawCode);

  if (!isUS && !isCA) {
    return NextResponse.json(
      {
        serviceable: false,
        message: "Please enter a valid 5-digit US ZIP or Canadian postal code (e.g. M5V 2T6).",
      },
      { status: 400 }
    );
  }

  const now = new Date();
  const addBusinessDays = (start: Date, days: number) => {
    const d = new Date(start);
    let added = 0;
    while (added < days) {
      d.setDate(d.getDate() + 1);
      const day = d.getDay();
      if (day !== 0 && day !== 6) added += 1;
    }
    return d;
  };

  const minDays = isUS ? 7 : 9;
  const maxDays = isUS ? 10 : 12;
  const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

  return NextResponse.json({
    serviceable: true,
    country: isUS ? "US" : "CA",
    postalCode: rawCode.toUpperCase(),
    courier: isUS ? "Insured Express Air (USA)" : "Insured Express Air (Canada)",
    estimatedRange: `${fmt.format(addBusinessDays(now, minDays))} – ${fmt.format(
      addBusinessDays(now, maxDays)
    )}`,
    signatureRequired: true,
  });
}
