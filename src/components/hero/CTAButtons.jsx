import Button from "../ui/Button";

const CTAButtons = () => {
  return (
    <div className="mt-8 flex flex-wrap gap-4">
      <Button>
        Hire Me
      </Button>

      <Button
        className="bg-transparent border border-zinc-700 hover:bg-zinc-800"
      >
        Download CV
      </Button>
    </div>
  );
};

export default CTAButtons;