import SiteEngine from "@/components/terms-conditions/engine/SiteEngine";
import GraphicIcon from "@/components/icons/GraphicIcon";
import GraphicIcon2 from "@/components/icons/GraphicIcon2";
import Header from "@/components/terms-conditions/layout/Header";
import SiteMenu from "@/components/terms-conditions/layout/SiteMenu";
import LegalSection from "@/components/terms-conditions/sections/LegalSection";
import Footer from "@/components/terms-conditions/layout/Footer";

export default function Home() {
  return (
    <>
      <>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <canvas className="page-shadow" data-module="tree-shadow" aria-hidden="true" />
        <div
          className="loader"
          data-loader=""
          role="progressbar"
          aria-label="Loading Real Ethio"
          aria-colindextextria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
        >
          <div className="loader__ground" data-loader-ground="" aria-hidden="true" />
          <div className="plate" data-loader-plate="">
            <span className="plate__line plate__line--h" data-plate-line="h1" aria-hidden="true" />
            <span className="plate__line plate__line--h" data-plate-line="h2" aria-hidden="true" />
            <span className="plate__line plate__line--h" data-plate-line="h3" aria-hidden="true" />
            <span className="plate__line plate__line--h" data-plate-line="h4" aria-hidden="true" />
            <span className="plate__line plate__line--v" data-plate-line="v1" aria-hidden="true" />
            <span className="plate__line plate__line--v" data-plate-line="v2" aria-hidden="true" />
            <div className="plate__mark" data-plate-mark="" role="img" aria-label="Real Ethio">
              <span className="plate__word plate__word--la">
                <span data-plate-word="">
                  <GraphicIcon />
                </span>
              </span>
              <span className="plate__word plate__word--vida">
                <span data-plate-word="">
                  <GraphicIcon2 />
                </span>
              </span>
            </div>
            <div className="plate__track" data-plate-track="" aria-hidden="true">
              <span className="plate__fill" data-plate-fill="" />
            </div>
            <span className="plate__num-mask" aria-hidden="true">
              <span className="plate__num" data-plate-num="">
                0
              </span>
            </span>
            <p className="plate__slogan t-base" data-plate-slogan="">
              Your address in
              <br className="plate__break" />
              {" Addis Ababa"}
            </p>
          </div>
        </div>
        <div className="sheet" data-sheet="" aria-hidden="true">
          <div className="sheet__face">
            <span className="sheet__line">
              <span className="sheet__name" data-sheet-name-text="">
                {"Terms & Conditions"}
              </span>
            </span>
          </div>
        </div>
        <div className="route-progress" data-route-progress="" aria-hidden="true" />
        <Header />
        <SiteMenu />
        <main id="main">
          <LegalSection />
        </main>
        <Footer />
      </>
      <SiteEngine />
    </>
  );
}
