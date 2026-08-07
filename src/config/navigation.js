// export const navigation = [
//   {
//     id: 1,
//     label: "Home",
//     href: "#hero",
//   },
//   {
//     id: 2,
//     label: "About",
//     href: "#about",
//   },
//   {
//     id: 3,
//     label: "Skills",
//     href: "#skills",
//   },
//   {
//     id: 4,
//     label: "Experience",
//     href: "#experience",
//   },
//   {
//     id: 5,
//     label: "Projects",
//     href: "#projects",
//   },
//   {
//     id: 6,
//     label: "Education",
//     href: "#education",
//   },
//   {
//     id: 7,
//     label: "Contact",
//     href: "#contact",
//   },
// ];

export const navigation = [
  {
    id: 1,
    label: "Home",
    href: "#hero",
  },
  {
    id: 2,
    label: "About",
    href: "#about",
  },
  {
    id: 3,
    label: "Skills",
    href: "#skills",
  },
  {
    id: 4,
    label: "Experience",
    href: "#experience",
  },
  {
    id: 5,
    label: "Projects",
    href: "#projects",
  },
  {
    id: 6,
    label: "Education",
    href: "#education",
  },
  {
    id: 7,
    label: "Contact",
    href: "#contact",
  },
];

export const sectionIds = navigation.map((item) =>
  item.href.replace("#", "")
);