export const cards = [
  { src: "/img1.png", alt: "Portfolio sample one" },
  { src: "/img2.png", alt: "Portfolio sample two" },
  { src: "/img3.png", alt: "Portfolio sample three" },
  { src: "/img4.png", alt: "Portfolio sample four" },
  { src: "/img6.png", alt: "Portfolio sample five" },
  { src: "/img7.png", alt: "Portfolio sample six" },
];

export const heroTitle = "Create a portfolio website";
export const heroTitleLineTwo = "that stands out";
export const heroDescription = "Build your brand with an online portfolio stacked";
export const heroDescriptionLineTwo = "with design features and AI capabilities.";
export const featuresBaseBg = "#05070e";
export const featuresOverlayBg =
  "radial-gradient(circle at 100% 0%, rgba(16,67,255,0.30), transparent 38%), radial-gradient(circle at 90% 30%, rgba(31,83,255,0.28), transparent 40%)";

export const showcaseSections = [
  {
    heading: "Reach more people, and more clients",
    title: "Analyze & Track Your Portfolio Page",
    description: "Track the performance of your portfolio and understand your audience.",
    mainImage: "/newImage1.png",
  },
  {
    title: "Easy to update",
    description:
      "Keep your portfolio fresh and up-to-date with an easy-to-use interface. Add or remove content as needed without changing the share link.",
    mainImage: "/newimage2.png",
    reverse: true,
  },
];

export const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function getCardVariants(index) {
  const col = index % 3;
  const fromX = col === 0 ? -90 : col === 2 ? 90 : 0;

  return {
    hidden: { opacity: 0, x: fromX, y: 22, scale: 0.96 },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };
}
