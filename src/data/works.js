import { posts, postHref } from "./blog.js";

// ESSAYS & ACADEMIC PAPERS
// GitHub projects are pulled automatically from the GitHub API;
// you never list those here. These two arrays are for everything
// else. Each entry appears as a card on the Projects page,
// filterable by its tags.

// Essays come from the blog (src/data/blog.js), so a post only has to be
// written once to show up in both places.
export const writings = posts.map((p) => ({
  title: p.title,
  description: p.description,
  href: postHref(p),
  date: p.date.slice(0, 4),
  tags: ["essay"],
}));

export const papers = [
  // TODO: add academic papers as they're published. Example shape:
  //
  // {
  //   title: "Paper title",
  //   description: "Venue · co-authors · one-line summary.",
  //   href: "https://…",     // arXiv / ACL Anthology / PDF link
  //   date: "2027",
  //   tags: ["academic paper"],
  // },
  {
    title:
      "The Price of Reanalysis: Varying Ambiguous-Region Length in NP/Z Garden Paths to Dissociate Structural from Linear Prediction",
    description:
      "Independent research · Shows that garden-path effects in GPT-2-large and Pythia-1.4B are large (5–6.5 bits) but invariant to linear distance, ruling out strictly local and recency-weighted linear accounts of reanalysis and establishing the behavioral pattern an encoded-but-not-used account of syntactic structure requires.",
    href: "/papers/price-of-reanalysis.pdf",
    date: "2026",
    tags: ["academic paper"],
  },
];
