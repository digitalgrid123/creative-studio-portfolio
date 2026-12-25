// Built-in reviews, used until reviews are added in the admin. Only the first has final copy;
// the rest reuse it with placeholder names.
const TITLE = 'The "Peak Performance" UX Audit; Friction Detection; Conversion Lift.';
const QUOTE =
  "We finally stopped guessing why users were leaving. Our platform feels faster, smoother, and just works better and intuitively. The engagement metrics don’t lie. Our conversion rate is up 20%.";

export const reviews = [
  {
    image: "/reviews/wheat.jpg",
    pos: "50% 0%",
    name: "Name Surname",
    role: "Founder of Company",
    rating: 5,
  },
  {
    image: "/reviews/red.jpg",
    pos: "50% 20%",
    name: "Name Surname",
    role: "Founder of Company",
    rating: 5,
  },
  {
    image: "/reviews/sarah.png",
    pos: "50% 25%",
    name: "Sarah J.",
    role: "Founder of EverGreen",
    rating: 4,
  },
  {
    image: "/reviews/blonde.jpg",
    pos: "50% 25%",
    name: "Name Surname",
    role: "Founder of Company",
    rating: 5,
  },
  {
    image: "/reviews/forest.jpg",
    pos: "50% 80%",
    name: "Name Surname",
    role: "Founder of Company",
    rating: 5,
  },
].map((r) => ({ ...r, title: TITLE, quote: QUOTE }));
