export type Testimonial = {
  name: string;
  text: string;
  stars: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Aïcha K.",
    text: "Un cadre magnifique et une cuisine exceptionnelle. Le plateau de sushis est à tomber, et le service est aux petits soins. Une expérience à recommander.",
    stars: 5,
  },
  {
    name: "Marc D.",
    text: "Le meilleur restaurant fusion asiatique d'Abidjan. Le wagyu teppanyaki est fondant, les cocktails sont créatifs. On y revient à chaque fois.",
    stars: 5,
  },
  {
    name: "Sarah T.",
    text: "Ambiance lounge parfaite pour une soirée en amoureux. La terrasse est superbe. Mention spéciale pour le moelleux au chocolat.",
    stars: 4,
  },
  {
    name: "Kouadio B.",
    text: "Chef talentueux, produits de qualité et un décor qui fait voyager. Les prix reflètent la qualité, on paie ce qu'on mange.",
    stars: 5,
  },
];

export const RATING = {
  value: 4.5,
  count: 273,
} as const;
