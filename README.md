# Sharad Kushwah · Portfolio v1

The first version of my portfolio. **Live at [sharad-kushwah-01.vercel.app](https://sharad-kushwah-01.vercel.app/)**. It originally ran at sharad.pro.

My current portfolio is v3, live at [sharad-kushwah-03.vercel.app](https://sharad-kushwah-03.vercel.app/).

![The home page: orbiting rings around the profile photo, with a typewriter intro](docs/screenshots/hero.jpg)

## Versions

| Version | Live | Repository | Built with |
|---|---|---|---|
| **v1** (this one) | [sharad-kushwah-01.vercel.app](https://sharad-kushwah-01.vercel.app/) | `sharad-kushwah-portfolio` | Next.js 14 (Pages Router), Sanity CMS, Framer Motion, a 3D Earth |
| v2 | [sharad-kushwah-02.vercel.app](https://sharad-kushwah-02.vercel.app/) | `portfolio-v2` (private) | Next.js 16, React 19, Tailwind CSS 4, Motion, visx charts |
| v3 (current) | [sharad-kushwah-03.vercel.app](https://sharad-kushwah-03.vercel.app/) | [`portfolio-v3`](https://github.com/thevueeguy/portfolio-v3) | Next.js 16 static export, three.js, Web Audio; no CMS |

## What's on the site

- **Home (`/`):** a dark page that scrolls one section at a time. It opens on orbiting rings around the profile photo with a typewriter intro, then About, Work experience on a vertical timeline, Projects, Skills, Certificates and Testimonials. A floating button downloads the résumé.
- **Contact (`/contact`):** a 3D Earth (React Three Fiber, model in `public/earth/`) and a form that opens your email app with the message already written.

<table>
  <tr>
    <td><img src="docs/screenshots/about.jpg" alt="About: a short bio beside a 3D cube" /></td>
    <td><img src="docs/screenshots/experience.jpg" alt="Experience: roles on a vertical timeline" /></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/skills.jpg" alt="Skills: technology icons, with proficiency on hover" /></td>
    <td><img src="docs/screenshots/certificates.jpg" alt="Certificates: click one to view it full size" /></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/projects.jpg" alt="Projects: side projects with how long each took, and the three versions of this portfolio, with a haiku on this one" /></td>
  </tr>
</table>

<p>
  <img src="docs/screenshots/contact.jpg" alt="Contact: a 3D Earth beside the contact form" width="71%" />
  <img src="docs/screenshots/mobile.jpg" alt="The home page on a phone" width="26.1%" />
</p>

## How the content works

All content lives in [Sanity](https://www.sanity.io). The studio is in [`sanity-portfolio/`](sanity-portfolio) (Sanity Studio v2). Its document types are `pageInfo`, `experience`, `project`, `skill`, `social`, `testimonial` and `certificate`.

- **At build time**, `getStaticProps` in `pages/index.tsx` and `pages/contact/index.tsx` calls the helpers in `utils/get*.ts`. These query Sanity directly. The GROQ queries live in one place, [`utils/queries.ts`](utils/queries.ts).
- **The `/api/fetch*` routes** return the same data as JSON, using the same queries.
- **Projects are the exception.** They live in [`data/projects.ts`](data/projects.ts), not in Sanity: side projects, each with how long it really took (from its commits), and the three versions of this portfolio. v2 and v3 link to their live sites; this site's own card shows a haiku where its link would be. The Sanity `project` documents are no longer shown.
- **To publish a content change**, edit it in the studio, then redeploy the site. The pages are static, so the change appears after the next build.

> Before December 2026 the build fetched this site's own `/api` routes over the network, so it failed whenever that address stopped answering with JSON. Querying Sanity directly removed that dependency.

## Run it

```bash
yarn install
yarn dev        # http://localhost:3000
yarn build
```

Set these environment variables, in `.env.local` locally or in the Vercel project:

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID (required) |
| `NEXT_PUBLIC_SANITY_DATASET` | The dataset to read; defaults to `production` |

`NEXT_PUBLIC_BASE_URL` is no longer used.

To run the studio:

```bash
cd sanity-portfolio
yarn install
yarn start
```

## Update the résumé

Replace `public/Sharad_Resume.pdf` and keep the file name. The download button links to it.

## Libraries

| Library | Used for |
|---|---|
| Next.js 14 | Pages, static generation, API routes |
| Sanity (`next-sanity`, `@sanity/image-url`) | Content and images |
| Tailwind CSS, `tailwind-scrollbar` | Styling and scrollbars |
| Framer Motion | Animations |
| React Three Fiber, drei, three.js | The 3D Earth on the contact page |
| `react-simple-typewriter` | The typing effect in the hero |
| `react-vertical-timeline-component` | The work experience timeline |
| Swiper | Slides |
| `react-hook-form` | The contact form |
| `react-social-icons`, Heroicons | Icons |
| `react-tooltip`, `react-modal-image`, `react-simple-toasts` | Tooltips, image previews, toasts |
| `@vercel/speed-insights` | Performance metrics on Vercel |

## Contact

[sharadrkushwah@gmail.com](mailto:sharadrkushwah@gmail.com) · [LinkedIn](https://www.linkedin.com/in/sharad-kushwah/) · [GitHub](https://github.com/thevueeguy)
