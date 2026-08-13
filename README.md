# Caching in Next.js 16

Five short lessons on **Cache Components** — `use cache`, cache keys, tag-based invalidation,
Draft Mode, and how to verify any of it actually works — written against a headless WordPress +
Next.js stack.

📖 **[Read the course →](https://superhuit-agency.github.io/nextjs-caching-course/)**

## Why

Next.js 16 replaced the caching model wholesale. A route is no longer static *or* dynamic: it's a
prerendered shell with dynamic holes, and you declare which is which. Most writing about
`use cache` online describes the Next 15 canary API and is wrong in the details, so everything
here is sourced from the current documentation and cited inline.

The worked example is headless WordPress + WPGraphQL — caching CMS content effectively forever and
invalidating it precisely when an editor hits Publish. The reasoning transfers to any CMS-backed
Next.js app.

## Contents

| Lesson | Idea |
| --- | --- |
| [1 · The Three Buckets](lessons/0001-the-three-buckets.html) | Every async read is cached, runtime, or predictable |
| [2 · What the Key Costs](lessons/0002-what-the-key-costs.html) | Entries are the product of distinct argument values |
| [3 · Tags That Match WordPress](lessons/0003-tags-that-match-wordpress.html) | `cacheTag` declares dependencies; `revalidateTag` announces change |
| [4 · Draft Mode Is a Master Switch](lessons/0004-draft-mode-is-a-master-switch.html) | Preview disables caching across the whole tree |
| [5 · Proving It](lessons/0005-proving-it.html) | A broken cache looks exactly like a working one |

Plus three reference documents built to be kept open while coding, and to print well:
a [glossary](reference/glossary.html), a [`use cache` cheat sheet](reference/use-cache-cheatsheet.html),
and the [WordPress tag scheme](reference/wp-tag-scheme.html).

## Status

The Next.js behaviour described here is cited from the official docs throughout, against
**Next 16.2–16.3**.

The **WordPress tag scheme is a proposal** — a house pattern being validated on a real site before
it goes into the starter. Treat it as a design under review, not documentation.

Related work: [superstack#141](https://github.com/superhuit-agency/superstack/issues/141) ·
[nextjs-revalidate#81](https://github.com/superhuit-agency/nextjs-revalidate/issues/81)

## Local development

Static HTML with no build step. Open `index.html`, or serve the directory:

```sh
python3 -m http.server 8000
```

`assets/course.css` is the shared stylesheet and `assets/quiz.js` the retrieval-quiz widget; every
lesson links both. Keeping new lessons on those two components is what makes the set read as one
course rather than a pile of one-offs.
