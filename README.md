# Date Proposal 💖

A playful Next.js date-proposal app: runaway “No” button, 3D heart, planning wizard, and a digital ticket saved with Prisma + SQLite.

## Install

From `my-app`:

```bash
npm install --legacy-peer-deps
npx prisma db push
npm run dev
```

`--legacy-peer-deps` avoids React Native / Expo peer noise from `@react-three/fiber`.

Open [http://localhost:3000](http://localhost:3000).

## Folder structure

```
app/
  actions.ts          # saveDatePlan server action
  page.tsx            # mounts ProposalApp
  layout.tsx / globals.css
components/
  ProposalApp.tsx     # ask → plan → ticket flow
  Landing.tsx
  FloatingHeart.tsx   # R3F heart
  RunawayButton.tsx   # dodges cursor
  DateTicket.tsx
  wizard/             # date/time, food, activity steps
lib/
  prisma.ts
  constants.ts        # food & activity options
prisma/
  schema.prisma       # DatePlan model
```

## Ideas you can add later

- Personalize the headline with her name via `NEXT_PUBLIC_HER_NAME`
- Confetti burst on the ticket screen
- Optional “Surprise me” that randomizes food + activity
- A private `/admin` page (password-gated) to read saved plans with `prisma.datePlan.findMany`
- Soft ambient music toggle on the landing page
- Share ticket as an image (`html-to-image`)
