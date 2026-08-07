// const Footer = () => {
//   return (
//     <footer className="py-12 text-center text-zinc-500">
//       © {new Date().getFullYear()} Vishal Singh.
//       All Rights Reserved.
//     </footer>
//   );
// };

// export default Footer;

import Container from "../ui/Container";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-8">
      <Container>
        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-4
            text-sm
            text-slate-400

            md:flex-row
          "
        >
          <p>
            © {new Date().getFullYear()} Vishal Singh.
            All rights reserved.
          </p>

          <p>
            Built with React, Tailwind CSS &
            Framer Motion.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;