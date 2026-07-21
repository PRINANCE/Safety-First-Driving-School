# Safety First Driving School

A website for **Safety First Driving School**, a Code 8 driving school based in Cape Town, South Africa. Built to help learners find lessons, understand the learner's licence process, and book directly online.

🔗 **Live site:** _coming soon_

## Features

- **Home** — introduction and overview of the school
- **About** — who Safety First Driving School is and what sets them apart
- **Lessons** — packages on offer, with a car photo gallery (exterior & interior)
- **Learners** — guidance for getting a learner's licence
- **Book** — booking form for lessons
- **Contact** — get in touch
- **Reviews** — what past learners say

## Tech Stack

- [React 19](https://react.dev/)
- [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) — file-based routing & SSR
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) — accessible, reusable UI components
- [Vite](https://vitejs.dev/) — build tool

## Getting Started

Clone the repo and install dependencies:

```bash
git clone https://github.com/PRINANCE/Safety-First-Driving-School.git
cd Safety-First-Driving-School
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Structure

```
src/
├── assets/          # images (logo, car photos)
├── components/
│   ├── ui/          # shadcn/ui component library
│   └── site-shell.tsx  # shared layout (nav/footer)
├── lib/              # utilities & error handling
├── routes/            # one file per page (file-based routing)
├── router.tsx
├── server.ts
└── styles.css
```

## Author

Built by [Prinance Mathabela](https://www.linkedin.com/in/prinance-mathabela-95b136238) — freelance web developer under **Nex Grid Technologies**.
