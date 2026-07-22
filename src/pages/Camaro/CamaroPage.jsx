import { useCallback, useState } from "react";
import CamaroHero from "./CamaroHero";
import CamaroIntro from "./CamaroIntro";
import "./CamaroPage.css";

function CamaroPage() {
  const [introFinished, setIntroFinished] = useState(false);
  const finishIntro = useCallback(() => setIntroFinished(true), []);

  return (
    <main className="camaro-page">
      <CamaroIntro onComplete={finishIntro} />
      <CamaroHero animateSpecs={introFinished} />
    </main>
  );
}

export default CamaroPage;
