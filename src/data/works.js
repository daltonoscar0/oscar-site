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
      "Independent research · Across eleven models, Pythia-70M to 6.9B plus the four GPT-2 sizes, garden-path effects are large at every length, 5.25 to 6.51 bits in the two models analysed in depth, which rules out strictly local prediction. The effect never grows as the ambiguous region lengthens and modestly shrinks.",
    href: "/papers/price-of-reanalysis.pdf",
    date: "2026",
    tags: ["academic paper"],
  },
];
