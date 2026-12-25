# Utkarsh Chauhan’s developer portfolio

A single-page portfolio with four statically generated project case studies for Utkarsh Pratap Singh Chauhan, a backend-focused full-stack developer studying Computer Science and Engineering (Data Science) at PSIT Kanpur, class of 2027.

The site uses Next.js App Router, strict TypeScript, Tailwind CSS, Lucide, and self-hosted Geist. It includes mobile navigation, interactive architecture diagrams, keyboard-accessible screenshot galleries, a résumé download, and a clipboard contact action.

## Local development

Use Node.js 22.13 or newer and npm. From the project root, run:

```sh
npm ci
npm run dev
```

Visit [the local site](http://localhost:3000). All content renders without environment variables. Geist Sans and Geist Mono ship with the application through `next/font/local`.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

Type checking first generates App Router types and then runs `tsc --noEmit`. The production build prerenders the homepage, project routes, social image, favicon, robots file, and sitemap. To preview on another port, set `PORT` for both the build and the start command so local social image URLs match.

## Structure

| Location | Responsibility |
| --- | --- |
| `src/data/profile.ts` | Identity, contact channels, positioning, background, experience, education, core stack, and navigation |
| `src/data/projects.ts` | Ordered, typed project records with optional verified links, stack, screenshot, and status |
| `src/data/case-studies.ts` | Optional architecture graphs and source-backed engineering decisions |
| `src/data/skills.ts` | Skill groups and current learning |
| `src/components/layout/` | Sticky header, mobile navigation, active section tracking |
| `src/components/sections/` | Hero, projects, background, skills, career, education, and contact |
| `src/components/projects/` | Interactive architecture diagrams and engineering disclosures |
| `src/components/ui/` | CSS artwork and a reduced-motion-aware hero entrance |
| `src/app/` | Page composition, styles, fonts, metadata, icon, social image, robots, and sitemap |
| `src/lib/site.ts` | Production origin validation and résumé discovery |

## Updating content

- Add a confirmed email, GitHub URL, or LinkedIn URL to `contact` in `src/data/profile.ts`. An email enables the mailto button. A development-only note identifies a missing email.
- Replace `public/resume/Utkarsh_resume.pdf` to update the résumé downloads in the header and hero. Preserve the filename casing and rebuild.
- Edit project records to update descriptions, highlights, and technology badges. Source and demo links appear when their optional HTTPS fields are configured.
- Edit `src/data/case-studies.ts` for the optional architecture diagrams and engineering decisions. Each connector joins adjacent stages. Evidence points to a public source revision or identifies the local V2 source files. Run `npm test` to validate the diagram data, evidence links, and origin safeguards.
- Each project generates a 1200 × 630 PNG at `/projects/<project-id>/share.png`. Open Graph and Twitter metadata use the same image. Set `SITE_URL` on the production deployment and rebuild before sharing public links.
- Place screenshots under `public/projects/<project-id>/`. Add each to the project’s `screenshots` array with its public path, a short view label, descriptive alt text, and intrinsic width and height. Each captioned image opens a keyboard-accessible viewer on the case-study page. With JavaScript disabled, the same link opens the full-size original.
- Update the status and technical work on FarmNiti as milestones are confirmed. The current entry describes work in development.
- Colors, spacing, and responsive styles live in `src/app/globals.css`, `src/app/portfolio.css`, and `src/app/mobile.css`. The homepage and `/projects/[slug]` use the same typed project records.

## GitHub and Vercel

1. Review the résumé and screenshots before publishing. The public résumé includes a phone number and the configured contact email. Create an empty **private** repository under your personal GitHub account, using a dedicated name such as `portfolio`. The repository can remain private while the Vercel site is public.
2. Connect the verified repository URL and push the prepared commit from the project root. Authenticate to GitHub when prompted.

   ```sh
   git remote add origin <your-repository-url>
   git remote -v
   git push -u origin main
   ```

   If `origin` already exists, verify its owner and repository name before pushing. An empty repository avoids merging starter files into the portfolio history.

3. In your personal Vercel **Hobby** account, choose **Add New → Project**, authorize Vercel to access the dedicated GitHub repository, and import it. Use **Next.js**, the repository root, Node.js **22.x**, and the default install, build, and output settings. Confirm `main` as the production branch.
4. Deploy once to obtain the production URL. In **Settings → Environment Variables**, set `SITE_URL` for **Production** to the verified HTTPS origin shown in the dashboard. Enter the origin without a path, query, or fragment. Use the permanent Vercel production hostname or a connected custom domain.
5. Open the Vercel project’s **Analytics** tab and enable **Web Analytics**. Redeploy production so the build picks up `SITE_URL` and Vercel provisions the analytics endpoint. The app includes the standard page-view integration only on Vercel production with a configured origin. Hobby’s free allowance is 50,000 events per month across the team.
6. The configured production deployment emits absolute canonicals and social-image URLs, permits indexing, and includes the homepage and all four case studies in the sitemap. Development, previews, and production builds without `SITE_URL` retain `noindex` and block crawling.

[GitHub’s existing-project guide](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) · [Vercel Git deployments](https://vercel.com/docs/git) · [Vercel Web Analytics](https://vercel.com/docs/analytics/quickstart) · [Analytics plan limits](https://vercel.com/docs/analytics/limits-and-pricing)

### Deployed-site verification

- Open the homepage and the TripForge, Nestra, NEXUS, and FarmNiti case studies. Check the mobile dock, case-study return links, architecture diagrams, screenshot galleries, résumé download, and Copy Email over HTTPS.
- Check `/robots.txt` and the five entries in `/sitemap.xml`. Inspect the canonical and social-preview URLs, confirm each `/projects/<project-id>/share.png` loads, and check that a separate preview deploy retains `noindex`.
- Open the live site and confirm page views appear in Vercel Web Analytics. Keep the dashboard open long enough for the first visit to register.
- Run mobile and desktop Lighthouse against the public production URL. Record the measured Performance, Accessibility, Best Practices, and SEO scores.

## Package choices

The application uses Next.js App Router, strict TypeScript, Tailwind CSS, Lucide React, and self-hosted Geist. CSS handles the hero animation, and browser-native observers and animations handle section reveals. The header, screenshot viewer, architecture explorer, email copy action, and scroll-triggered motion use client components. Project content and engineering disclosures render on the server. Package versions are pinned and the npm lockfile supports repeatable installation. ESLint uses the 9.x line supported by the React plugin in the resolved Next.js lint configuration.

[Next.js installation](https://nextjs.org/docs/app/getting-started/installation) · [Tailwind for Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) · [Lucide React](https://lucide.dev/guide/react/getting-started)
