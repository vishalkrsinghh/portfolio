// import Aurora from "./Aurora";
// import Spotlight from "./Spotlight";
// import Stars from "./Stars";
// import Noise from "./Noise";

// const Background = () => {
//   return (
//     <div className="fixed inset-0 -z-50 overflow-hidden">

//       <Aurora />

//       <Stars />

//       <Spotlight />

//       <Noise />

//     </div>
//   );
// };

// export default Background;

// import Aurora from "./Aurora";
// import Spotlight from "./Spotlight";
// import Noise from "./Noise";

// const Background = () => {
//   return (
//     <div className="fixed inset-0 -z-50 overflow-hidden">
//       <Aurora />
//       <Spotlight />
//       <Noise />
//     </div>
//   );
// };

// export default Background;

import Aurora from "./Aurora";
import Spotlight from "./Spotlight";
import Noise from "./Noise";
import CanvasBackground from "./CanvasBackground";

const Background = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">
      <CanvasBackground />
      <Aurora />
      <Spotlight />
      <Noise />
    </div>
  );
};

export default Background;