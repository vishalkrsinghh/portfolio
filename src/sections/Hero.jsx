// import site from "../config/site";

// const Hero = () => {
//   return <>
//   {/* <section>Hero</section> */}
//    <h1>{site.name}</h1>
//    <p>{site.title}</p>
// </>;
// };

// export default Hero;

// import HeroCard from "../components/hero/HeroCard";
// import ProfileCard from "../components/hero/ProfileCard";
// import Container from "../components/ui/Container";

// const Hero = () => {
//   return (
//     <section className="py-20">

//       <Container>

//         <div className="grid gap-6 lg:grid-cols-3">

//           <div className="lg:col-span-2">
//             <HeroCard />
//           </div>

//           <ProfileCard />

//         </div>

//       </Container>

//     </section>
//   );
// };

// export default Hero;


import Container from "../components/ui/Container";
import HeroCard from "../components/hero/HeroCard";
import ProfileCard from "../components/hero/ProfileCard";

const Hero = () => {
  return (
    <section id="hero" className="relative overflow-hidden scroll-mt-24 py-24">
 

      <Container>

        <div className="grid gap-6 lg:grid-cols-3">

          <div className="lg:col-span-2">
            <HeroCard />
          </div>

          <ProfileCard />

        </div>

      </Container>

    </section>
  );
};

export default Hero;