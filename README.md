# Move to SZ

Move to SZ is a standalone bilingual Shenzhen relocation and startup guide for founders, builders, robotics teams, AI hardware startups, overseas entrepreneurs, and digital nomads.

The MVP uses Next.js, TypeScript, Tailwind CSS, the App Router, and static typed data files. There is no backend.

## Routes

- `/zh` and `/en`
- `/zh/guides` and `/en/guides`
- `/zh/housing` and `/en/housing`
- `/zh/neighborhoods` and `/en/neighborhoods`
- `/zh/startup` and `/en/startup`
- `/zh/hardware` and `/en/hardware`
- `/zh/events` and `/en/events`
- `/zh/visas` and `/en/visas`
- `/zh/calculator` and `/en/calculator`
- `/zh/resources` and `/en/resources`

## Data Files

- `src/data/types.ts`: shared TypeScript types.
- `src/data/resources.ts`: resource directory records.
- `src/data/neighborhoods.ts`: Shenzhen area records.
- `src/data/checklists.ts`: reusable checklist content.
- `src/data/events.ts`: static sample community and event records.
- `src/data/costDefaults.ts`: default values for the budget calculator.

## Add Resources

Edit `src/data/resources.ts` and add a record matching the `Resource` type:

```ts
{
  id: "unique-id",
  titleZh: "中文标题",
  titleEn: "English title",
  descriptionZh: "中文描述",
  descriptionEn: "English description",
  category: "hardware",
  area: "Nanshan",
  website: "https://example.com",
  tags: ["prototype", "startup"]
}
```

Use only categories defined in `src/data/types.ts`.

## Add Neighborhoods

Edit `src/data/neighborhoods.ts`. Each record includes Chinese and English fields for best use case, startup relevance, transport, lifestyle, and tags.

## Edit Calculator Defaults

Edit `src/data/costDefaults.ts`. Values are monthly CNY estimates and are intentionally editable by the user on the calculator page.

## Bilingual Content

Routes use the locale segment: `/zh/...` or `/en/...`. UI labels live in `src/lib/i18n.ts`. Static data records include Chinese and English fields; components choose the correct field for the current locale.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Content Notes

Visa and company setup pages are general information only. Verify legal, tax, immigration, finance, and compliance decisions with official sources or qualified advisors.
