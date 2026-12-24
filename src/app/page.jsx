import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import ExploreByStream from "@/components/home/ExploreByStream";

import "./page.scss";

export default function HomePage() {
  return (
    <div className="cci-home">
      <Header />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ExploreByStream />
      </main>
    </div>
  );
}