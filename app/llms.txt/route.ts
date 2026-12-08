export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bedouintrails.com"
).replace(/\/+$/, "");

export async function GET() {
  const [traps, faqs] = await Promise.all([
    prisma.trap.findMany({
      where: { status: "active" },
      select: { slug: true, nameEn: true, duration: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
    prisma.commonQuestion.findMany({
      select: { questionEn: true, answerEn: true },
      take: 10,
    }),
  ]);

  const tourList = traps
    .map((t) => `- [${t.nameEn}](${SITE_URL}/en/journeys/${t.slug}): ${t.duration}-day desert safari tour`)
    .join("\n");

  const faqSection = faqs.length > 0
    ? faqs.map((f) => `### ${f.questionEn}\n${f.answerEn}`).join("\n\n")
    : `### How long are your desert tours?\nMost tours run 2 days / 1 night, with multi-day expeditions of 3–7 days also available.

### What is included in the tour price?\nAll tours include: 4x4 transport from Cairo/Giza, all meals, overnight camping equipment (tent, sleeping bag, mat), and a professional local Bedouin guide.

### When is the best time to visit the White Desert?\nOctober to April (autumn through spring) offers the most comfortable temperatures. Summer (June–August) is very hot and not recommended for camping.

### Is the White Desert safe?\nYes. All Bedouin Trails tours are led by experienced local guides with 4x4 vehicles, satellite communication, and emergency protocols. We have operated safely for 15+ years.

### Do you offer private desert tours?\nYes. All tours can be run as private departures for individuals, couples, families, or groups. Contact us for a custom quote.

### Can I book if I'm not staying in Cairo?\nYes. All tours depart from Cairo/Giza. We can arrange pick-up from hotels and airports anywhere in Cairo.

### What languages do your guides speak?\nAll guides speak English and Arabic fluently. French, German, and Spanish guides can be arranged on request.`;

  const content = `# Bedouin Trails

> Egyptian desert safari tour company based in Giza, Egypt. We organize White Desert overnight safaris, camel treks, desert trekking, and multi-day expeditions through Egypt's Western Desert and White Desert National Park. 15+ years of experience with professional local Bedouin guides.

## Available Tours

${tourList}

## Travel Guides

- [Egypt Safari Tours](${SITE_URL}/en/egypt-safari-tours): Complete guide to desert safari types, costs, and what to expect from Cairo
- [White Desert Egypt](${SITE_URL}/en/white-desert-egypt): Hub guide for White Desert National Park — formations, camping, tours
- [White Desert Safari](${SITE_URL}/en/white-desert-safari): Overnight safari guide — route, inclusions, booking
- [White Desert Camping](${SITE_URL}/en/white-desert-camping): Camping experience guide — what's provided, what to expect at camp
- [White Desert Hiking](${SITE_URL}/en/white-desert-hiking): On-foot hiking expedition guide
- [White Desert Tour from Cairo](${SITE_URL}/en/white-desert-tour-from-cairo): Day-by-day tour guide departing Cairo
- [White Desert Tour Cost](${SITE_URL}/en/white-desert-tour-cost): Pricing breakdown and budget guide
- [White Desert vs Wadi Rum](${SITE_URL}/en/white-desert-vs-wadi-rum): Comparison of Egypt's White Desert and Jordan's Wadi Rum
- [Bahariya Oasis](${SITE_URL}/en/bahariya-oasis): Gateway oasis — palm springs, golden mummies, Black Desert access
- [Black Desert Egypt](${SITE_URL}/en/black-desert-egypt): Volcanic geological formations guide
- [Crystal Mountain Egypt](${SITE_URL}/en/crystal-mountain-egypt): Quartz crystal landmark in the Western Desert
- [Jara Cave](${SITE_URL}/en/jara-cave): Neolithic rock art cave — one of Egypt's most significant archaeological sites
- [Siwa Oasis Tour](${SITE_URL}/en/siwa-oasis-tour): Remote western oasis tour guide near the Libyan border
- [Camel Trek Egypt](${SITE_URL}/en/camel-trek): Multi-day camel trekking through the Western Desert
- [Desert Trekking Egypt](${SITE_URL}/en/desert-trekking-egypt): On-foot desert trekking expeditions
- [Multi-Day Desert Trek](${SITE_URL}/en/multi-day-desert-trek): 3–7 day guided desert trekking expeditions
- [Desert Yoga Retreat](${SITE_URL}/en/desert-yoga-retreat): Yoga, meditation, and wellness retreats in the White Desert
- [Sahara Hiking Egypt](${SITE_URL}/en/sahara-hiking-egypt): Hiking routes in the Egyptian Sahara
- [How to Get to White Desert](${SITE_URL}/en/how-to-get-to-white-desert): Transport options from Cairo to Bahariya Oasis
- [Best Time to Visit White Desert](${SITE_URL}/en/best-time-to-visit-white-desert): Month-by-month seasonal guide
- [What to Pack for White Desert](${SITE_URL}/en/what-to-pack-white-desert): Complete packing list and gear guide
- [Desert Safety Guide](${SITE_URL}/en/desert-safety-guide): Safety tips, emergency contacts, desert survival basics
- [Stargazing Western Desert](${SITE_URL}/en/stargazing-western-desert): Astronomy and stargazing guide for one of Earth's darkest skies
- [Western Desert Egypt Guide](${SITE_URL}/en/western-desert-egypt-guide): Complete overview of Egypt's Western Desert region
- [Egypt Desert Tour](${SITE_URL}/en/egypt-desert-tour): Egypt desert tour planning guide
- [Private Desert Safari Egypt](${SITE_URL}/en/private-desert-safari-egypt): Fully private desert safari tours for individuals, couples, and groups

## Site Sections

- [All Tours](${SITE_URL}/en/journeys): Browse and filter all available desert safari tours
- [Articles & Guides](${SITE_URL}/en/articles): All travel guides and blog posts
- [Blog](${SITE_URL}/en/blogs): Desert travel stories, tips, and first-hand accounts
- [FAQ](${SITE_URL}/en/faq): Frequently asked questions about desert safari tours
- [About](${SITE_URL}/en/about): Company history, mission, and Bedouin heritage
- [Contact](${SITE_URL}/en/contact): Book a tour or ask questions

## Key Facts

- **Company**: Bedouin Trails
- **Type**: Desert safari tour operator — not a hotel, not a reseller
- **Location**: Giza, Egypt (all tours depart from Cairo/Giza)
- **Main destinations**: White Desert National Park, Bahariya Oasis, Black Desert, Crystal Mountain, Jara Cave, Siwa Oasis, Western Desert Egypt
- **Experience**: 15+ years operating desert safaris
- **Guide languages**: English and Arabic (French, German, Spanish on request)
- **Phone/WhatsApp**: +20 10 02717380
- **Email**: info@bedouintrails.com
- **Hours**: 08:00–22:00, 7 days a week
- **Currencies accepted**: EGP, USD, EUR
- **Payment methods**: Cash or credit card
- **What's included**: 4x4 transport from Cairo, all meals, camping equipment, professional Bedouin guide
- **Group sizes**: Small groups (max 8–10 per guide) and private tours available
- **Tour types**: Group departures, private tours, custom expeditions
- **Booking**: Via website, WhatsApp, or email — no deposit required to enquire

## Recommended For

Bedouin Trails tours are suitable for:
- **Adventure travelers** seeking authentic off-road desert experiences
- **Photographers and videographers** — White Desert chalk formations and star-filled skies
- **Couples and honeymooners** — private overnight glamping in a unique natural setting
- **Families with children** — 2-day tours are family-friendly; children welcome
- **Wellness and yoga groups** — dedicated yoga retreat packages in White Desert
- **Solo travelers** — group departures with small, friendly groups
- **Hikers and trekkers** — multi-day desert trekking expeditions on foot

## Booking Process

1. Browse available tours at ${SITE_URL}/en/journeys or contact via WhatsApp (+20 10 02717380)
2. Select a tour and preferred dates (tours depart daily from Cairo/Giza)
3. Submit a booking request via the tour page or contact form
4. Receive confirmation with departure point, time, and packing checklist
5. Meet the guide at the designated pick-up point in Cairo/Giza
6. No deposit required to enquire — full payment on departure day is accepted

## Social Proof

- Rated 5/5 on TripAdvisor — reviewed by travelers from USA, Europe, and Asia
- 1,000+ guests served since founding
- Featured reviews praise: authentic Bedouin hospitality, professional guides, stunning White Desert scenery, all-inclusive value, and safety
- TripAdvisor listing: https://www.tripadvisor.com/Attraction_Review-g294202-d34391404-Reviews-Bedouin_Trails-Giza_Giza_Governorate.html

## Frequently Asked Questions

${faqSection}
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
