import Card from "../ui/Card";

import CTAButtons from "./CTAButtons";
import SocialLinks from "./SocialLinks";
import AvailabilityBadge from "./AvailabilityBadge";

import site from "../../config/site";

const HeroCard = () => {
  return (
    <Card className="h-full">

      <AvailabilityBadge />

      <p className="mt-8 text-zinc-400">
        Hello, I'm
      </p>

      <h1 className="mt-3 text-6xl font-bold">
        {site.name}
      </h1>

      <h2 className="mt-4 text-3xl text-blue-500">
        {site.title}
      </h2>

      <p className="mt-6 max-w-xl leading-8 text-zinc-400">
        {site.description}
      </p>

      <CTAButtons />

      <SocialLinks />

    </Card>
  );
};

export default HeroCard;