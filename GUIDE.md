# How this website works: a beginner's guide

This guide explains the new version of the site in plain words. You don't need to know any framework before reading it.

---

## 1. The big picture

**Before:** 4 HTML pages, each with ~350–580 lines. The navbar, mobile menu, footer and dark-mode switch were copied into every page, so changing the footer meant editing 4 files. One CSS file had 3,300 lines and one JS file had 930. jQuery and the whole Bootstrap library (about 10 MB) were in the repo but barely used. The profile photo was a 15 MB PNG that every visitor had to download.

**Now:** the site is built with **Astro**. You write small pieces ("components") once and reuse them. When you run `npm run build`, Astro joins them into normal `.html` files, shrinks the images, and puts it all in a `dist/` folder. That folder is what goes online.

| | Before | Now |
|---|---|---|
| Hand-written code | ~5,900 lines in 6 files | ~2,850 lines in 37 small files (largest is 278) |
| Navbar / footer copies | 4 of each | 1 of each |
| Libraries | Bootstrap + jQuery | none (Astro only runs at build time) |
| Profile photo download | 15 MB | about 30–60 KB (WebP, right size for the screen) |
| Whole built site | — | about 2.5 MB, all screenshots included |

---

## 2. Why Astro (and not React)?

You mentioned React. React is great for **apps**, where things change all the time (dashboards, chats). A portfolio is mostly **content** that doesn't change while you look at it.

- **React** sends a JavaScript library to every visitor, and the page is built in their browser. That's more to download and slower on cheap phones.
- **Astro** builds pages ahead of time. Visitors get plain HTML and CSS plus only the few lines of JavaScript the page needs (the menu, the popups, the form).

Astro components look a lot like HTML, so they're easy to learn, and the ideas carry over to React later: components, **props**, and looping over data. If you ever want a React component (an interactive widget, say), Astro can include one with `npx astro add react`.

"Node" is not a framework. **Node.js** is the program that runs JavaScript on your computer instead of in a browser. Astro and `npm` (the tool that installs packages) run on Node. Visitors never see Node, only the finished files.

---

## 3. The folder structure

```
├── public/                 files copied as-is (CNAME, favicon, resume PDF)
├── src/
│   ├── pages/              one file = one page (the URL comes from the file name)
│   │   ├── index.astro         → /            (home)
│   │   ├── projects.astro      → /projects
│   │   ├── resume.astro        → /resume
│   │   └── contact.astro       → /contact
│   ├── layouts/
│   │   └── BaseLayout.astro    <head>, navbar, footer, theme switch: wraps every page
│   ├── components/         reusable building blocks (see section 5)
│   ├── data/               your content as plain JavaScript lists
│   │   ├── site.js             name, email, links, nav menu
│   │   ├── projects.js         every project (cards + popups use this)
│   │   ├── skills.js           the 4 "Core Skills" cards
│   │   └── resume.js           everything on the Resume page
│   ├── scripts/            the small bits of browser JavaScript
│   ├── styles/global.css   colours, fonts, spacing shared by everything
│   └── assets/images/      images that Astro optimises
├── astro.config.mjs        Astro settings
├── package.json            project name, commands, dependencies
└── .github/workflows/deploy.yml   builds and publishes the site automatically
```

**Rule of thumb:** to change *what the site says*, edit `src/data/`. To change *how something looks or behaves*, open its component.

---

## 4. Anatomy of an `.astro` file

Every component has up to three parts. Here is `SkillCard.astro`, shortened:

```astro
---
// 1) THE SCRIPT (between the --- lines). Runs only when the site is BUILT.
//    Here you receive "props" (inputs) and prepare data.
const { number, title, items } = Astro.props;
---

<!-- 2) THE HTML. {curly braces} insert JavaScript values. -->
<article class="card">
  <span class="num">{number}.</span>
  <h3>{title}</h3>
  <ul>{items.map((item) => <li>{item}</li>)}</ul>
</article>

<style>
  /* 3) THE STYLES. These only apply to THIS component. */
  .card { padding: 2rem; border-radius: 20px; }
</style>
```

And this is how it's used in `CoreSkills.astro`:

```astro
{coreSkills.map((skill, i) => <SkillCard number={i + 1} title={skill.title} items={skill.items} />)}
```

Key ideas:

- **Props** are like function arguments. `<SkillCard title="Web Development" />` passes `title` in.
- **`.map()`** loops over a list and makes one element per item. Four skills in the data file means four cards. Add a fifth object and a fifth card appears, with no new HTML.
- **Scoped styles:** a `.card` class inside `SkillCard.astro` can't clash with a `.card` class in `ProjectCard.astro`. Astro adds a hidden unique tag to each one. That's why the CSS no longer needs long names like `.project-stack-card-content-info`.
- **`<slot />`** is a hole where whatever you put *between* a component's tags appears. `BaseLayout` uses it for page content, and `PageHeader` uses it for the Resume download button.
- **`<script>` inside a component** is browser JavaScript. Astro bundles it and includes it only once, even if the component shows up several times.

---

## 5. Every component, in one line each

| Component | What it does |
|---|---|
| `BaseLayout` | The frame of every page: `<head>`, fonts, navbar, footer, theme switch. A tiny script in `<head>` applies your saved dark/light choice *before* the page draws, so it never flashes white. |
| `Navbar` | One navbar for all screens. Wide screens show links, which shrink to "Available for work" when you scroll down. Phones show a menu button that opens a panel. Logic is in `scripts/navbar.js`. |
| `Avatar`, `AvailableBadge` | The round photo and the pulsing green dot, both used in the navbar. |
| `Hero` | "SOFTWARE \| photo \| DEVELOPER". The big words size themselves to their column (see 6.3). |
| `Portrait` | The photo with the waving "Hi 👋🏼" bubble, used in the hero and the contact section. |
| `SectionTitle` | The big uppercase heading plus intro text that every section uses. |
| `CoreSkills` + `SkillCard` | The numbered skills grid. |
| `About` | Contact details and "My Story". |
| `ProjectList` | Lays out project cards. With `stack`, cards stick and pile up as you scroll (Projects page). |
| `ProjectCard` | One card. The "View project" button is stretched over the whole card, so clicking anywhere opens it. |
| `ProjectDialog` | The project popup. It is built from data at build time, so no HTML lives inside JavaScript strings any more. |
| `Lightbox` | Full-screen image viewer: arrows, keyboard ← →, and swipe on phones. |
| `ContactForm` | The form, sent through Web3Forms (`scripts/contact-form.js`). The home page and the Contact page share it. |
| `ContactSection` | "Let's work together": portrait and form. |
| `PageHeader`, `ResumeSection`, `ResumeItem` | Building blocks of the inner pages. |
| `Footer`, `SocialLinks`, `ThemeToggle`, `Icon` | Footer, social icons, dark-mode switch, and every SVG icon in one place. |

---

## 6. How the features work

### 6.1 Dark mode
- `<html data-theme="dark">` is the switch. `global.css` defines colours as **CSS variables** (`--bg`, `--text`, `--accent`…), and `[data-theme='dark']` gives them different values. Components only ever use the variables, so every component gets dark mode for free.
- `scripts/theme.js` flips the attribute when you click and saves it in `localStorage`, the browser's small permanent storage.

### 6.2 Scroll reveal (the fade-up animations)
- Anything with `data-reveal` starts slightly lower and invisible.
- `scripts/reveal.js` uses an **IntersectionObserver**, a browser feature that says "tell me when this element appears on screen". When it appears, the script adds `in-view`, and CSS animates it in.
- If someone turned off animations in their phone or computer settings (`prefers-reduced-motion`), there is no motion.

### 6.3 Responsive design (all screen sizes)
These techniques replace Bootstrap's grid:
- **CSS Grid + `auto-fit`**: `repeat(auto-fit, minmax(320px, 1fr))` means "fit as many 320px-or-wider columns as possible". You get 1 column on phones and more on wide screens, with no breakpoints needed.
- **`clamp(min, preferred, max)`** for font sizes and spacing: text grows smoothly with the screen instead of jumping at breakpoints.
- **Container queries (`cqi`)**: the hero's "SOFTWARE/DEVELOPER" size themselves to their *column's* width, not the screen's, so they never spill out.
- **`100svh` / `100dvh`**: correct full-screen height on phones, where the address bar slides in and out.
- **Safe areas (`env(safe-area-inset-…)`)**: keeps the navbar, footer and buttons clear of iPhone notches, Dynamic Island and rounded corners.
- **Media queries** handle the few real layout changes: phone menu under 860px, and stacking under 760px. There is extra room on 2K/4K screens and special handling for landscape phones.
- Tested at 280px (Galaxy Fold, folded), 390px (iPhone), 768/1024px (tablets), 844×390 (landscape phone), 1440px (laptop) and 2560px (2K monitor). No sideways scrolling at any size.

### 6.4 Project popups & gallery
- They use the browser's built-in **`<dialog>`** element. `dialog.showModal()` opens it with a backdrop. Esc closes it, and keyboard focus stays inside. The old code did all of that by hand.
- Each project's popup is already in the page, built from `projects.js`. The script only opens and closes it.

### 6.5 Images
- `import cover from '../assets/images/PowerBI.png'` plus `<Image src={cover} widths={[480, 800, 1200]} />` tells Astro to make several **WebP** copies at different widths. The browser picks the smallest one that looks sharp on that screen.
- Images below the first screen use `loading="lazy"`, so they only download when you scroll near them.

### 6.6 Contact form
- It uses the browser's own validation (`required`, `type="email"`) instead of custom checks.
- It sends JSON to Web3Forms with `fetch()`. A hidden "honeypot" checkbox catches spam bots. A message shows success or failure, and screen readers announce it too.

---

## 7. Running it on your computer

1. Install **Node.js** (LTS) from nodejs.org.
2. In the project folder, run:
   ```bash
   npm install      # once: downloads Astro into node_modules/
   npm run dev      # starts a live preview at http://localhost:4321
   ```
   Edit any file and the browser updates by itself.
3. `npm run build` makes the final site in `dist/`. `npm run preview` serves that build so you can check it.

## 8. Common edits

- **Add a project:** put screenshots in `src/assets/images/`, import them at the top of `src/data/projects.js`, and copy one project object. The card, popup and gallery appear on both pages.
- **Change your email or links:** `src/data/site.js`.
- **Change the accent colour:** `--accent` in `src/styles/global.css`.
- **Add a page:** create `src/pages/blog.astro`, wrap it in `<BaseLayout title="Blog">`, and add it to `navLinks` in `site.js`.

## 9. Publishing (GitHub Pages)

The site now has to be **built** before it goes online, so GitHub Actions does it (`.github/workflows/deploy.yml`):

- On every pull request it builds the site, which is a check that nothing is broken.
- On every push to `main` it builds and **publishes**.

**One-time switch, do this right before merging into `main`:** repo **Settings → Pages → Build and deployment → Source: GitHub Actions**. Until then GitHub keeps serving the old files, and the custom domain (`public/CNAME`) carries over.

## 10. Things worth knowing about websites

- **HTML** = structure, **CSS** = looks, **JavaScript** = behaviour. Use the simplest one that does the job. Many effects here, like hover states, the menu animation and the sticky stack, are pure CSS.
- **Semantic HTML** (`<nav>`, `<main>`, `<article>`, `<dialog>`, `<button>`) gives you keyboard support and screen-reader support for free. Clickable things should be `<button>` or `<a>`, never a plain `<div>`.
- **Performance is mostly images.** Choose the right format (WebP/AVIF), the right size, and lazy loading. Your old 15 MB photo was most of the old page's weight.
- **Don't repeat yourself:** if you copy and paste something a third time, make it a component or a data list.
- **Branches:** work happens on a branch (here `claude/project-thread-cjlv1r`). `main` only changes when you merge, which keeps the live site safe while you test.
