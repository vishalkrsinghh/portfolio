import Card from "../ui/Card";

const ProfileCard = () => {
  return (
    <Card className="flex items-center justify-center">

      <img
        src="https://placehold.co/320x320"
        alt="Profile"
        className="rounded-3xl"
      />

    </Card>
  );
};

export default ProfileCard;