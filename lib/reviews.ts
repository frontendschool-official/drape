// Sample reviews from the Figma kit's product frame. There is no reviews table yet,
// so every product shows this demo block (a later chapter could move it to the database).
export const REVIEW_SUMMARY = {
  rating: 4.5,
  count: 120,
  // share of reviews for 5, 4, 3, 2 and 1 stars
  distribution: [40, 30, 15, 10, 5],
};

export const SAMPLE_REVIEWS = [
  {
    id: "r1",
    author: "ahmad abdullah",
    avatar: "/reviews/reviewer-1.png",
    when: "2 weeks ago",
    stars: 5,
    text: "Absolutely stunning! It is incredibly soft and surprisingly warm. A neutral shade that goes with everything, and it looks far more expensive than it costs.",
    likes: 25,
    dislikes: 2,
  },
  {
    id: "r2",
    author: "ayman ayman",
    avatar: "/reviews/reviewer-2.png",
    when: "1 month ago",
    stars: 4,
    text: "Five stars for quality and fast shipping. Well made and durable. I'm already planning to buy another one in a different color!",
    likes: 18,
    dislikes: 3,
  },
];
