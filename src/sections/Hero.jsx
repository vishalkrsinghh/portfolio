import site from "../config/site";

const Hero = () => {
  return <>
  {/* <section>Hero</section> */}
   <h1>{site.name}</h1>
   <p>{site.title}</p>
</>;
};

export default Hero;