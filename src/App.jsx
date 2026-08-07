
// import './App.css'

// function App() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-950">
//       <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-10 shadow-2xl">
//         <h1 className="text-4xl font-bold text-blue-500">
//           Tailwind CSS is Working 🚀
//         </h1>

//         <p className="mt-4 text-zinc-400">
//           Welcome to your portfolio project.
//         </p>
//       </div>
//     </div>
//   );
// }


// export default App

// import Card from "./components/ui/Card";
// import Container from "./components/ui/Container";

// function App() {
//   return (
//     <div className="min-h-screen bg-[#09090B] py-10">
//       <Container>
//         <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
//           <Card className="xl:col-span-2 xl:row-span-2">
//             <h1 className="text-3xl font-bold">Hero Card</h1>
//             <p className="mt-4 text-zinc-400">
//               This will become your introduction section.
//             </p>
//           </Card>

//           <Card>About</Card>

//           <Card>Skills</Card>

//           <Card className="xl:col-span-2">
//             Projects
//           </Card>

//           <Card>Experience</Card>

//           <Card>Contact</Card>
//         </div>
//       </Container>
//     </div>
//   );
// }

// export default App;

// import Home from "./pages/Home";

// function App() {
//   return <Home />;
// }

// export default App;

// import { Background } from "./engine";

// import Home from "./pages/Home";

// function App() {
//   return (
//     <>
//       <Background />

//       <Home />
//     </>
//   );
// }

// export default App;

import BootScreen from "./boot/BootScreen";
// import Background from "./components/layout/Background";
import { useBoot } from "./boot/BootContext";

import { Background } from "./engine";

import Home from "./pages/Home";

function App() {

  const { bootFinished } = useBoot();

  return (
    <>

      <Background />

      <BootScreen />

      {bootFinished && <Home />}

    </>

  );
}

export default App;