import Hero from "./components/Hero";
import Page2 from "./components/Page2";
import Page3 from "./components/Page3";
import Page4 from "./components/Page4";
import Page5 from "./components/Page5";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-mono">
      <Hero />
      <Page2 />
      <Page3 />
      <Page4 />
      <Page5 />
    </main>
  );
}
