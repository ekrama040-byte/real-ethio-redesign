import SiteEngine from "@/components/terms-conditions/engine/SiteEngine";
import GraphicIcon from "@/components/icons/GraphicIcon";
import GraphicIcon2 from "@/components/icons/GraphicIcon2";
import SiteHeader from "@/components/site/SiteHeader";
import LegalSection from "@/components/terms-conditions/sections/LegalSection";
import Footer from "@/components/terms-conditions/layout/Footer";

export default function Home() {
  return (
    <>
      <>
        <a className="absolute top-4 left-4 z-400 px-4 py-2 bg-burgundy text-cream opacity-0 pointer-events-none transform-[translateY(-200%)] transition-[transform,opacity] duration-300 ease-out focus-visible:opacity-100 focus-visible:pointer-events-auto focus-visible:transform-[translateY(0)]" href="#main">
          Skip to content
        </a>
        <canvas className="page-shadow fixed inset-0 -z-1 h-full w-full pointer-events-none" data-module="tree-shadow" aria-hidden="true" />
        <div
          className="loader fixed inset-0 z-400 hidden overflow-hidden text-burgundy"
          data-loader=""
          role="progressbar"
          aria-label="Loading Real Ethio"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
        >
          <div className="absolute inset-0 bg-dune will-change-[opacity]" data-loader-ground="" aria-hidden="true" />
          <div className="plate absolute inset-0 overflow-hidden bg-black text-cream" data-loader-plate="">
            <span className="absolute inset-x-0 top-[27%] h-px bg-[#2a2a2a] transform-[scaleX(0)] max-md:top-[18%]" data-plate-line="h1" aria-hidden="true" />
            <span className="absolute inset-x-0 top-[51%] h-px bg-[#2a2a2a] transform-[scaleX(0)] max-md:top-[47.25%]" data-plate-line="h2" aria-hidden="true" />
            <span className="absolute inset-x-0 top-[56.5%] h-px bg-[#2a2a2a] transform-[scaleX(0)] max-md:top-[52.75%]" data-plate-line="h3" aria-hidden="true" />
            <span className="absolute inset-x-0 top-[84%] h-px bg-[#2a2a2a] transform-[scaleX(0)] max-md:top-[82%]" data-plate-line="h4" aria-hidden="true" />
            <span className="absolute inset-y-0 left-[31%] w-px bg-[#2a2a2a] transform-[scaleY(0)] max-md:left-[27%]" data-plate-line="v1" aria-hidden="true" />
            <span className="absolute inset-y-0 left-[69%] w-px bg-[#2a2a2a] transform-[scaleY(0)] max-md:left-[73%]" data-plate-line="v2" aria-hidden="true" />
            <div className="absolute top-[10.1%] left-1/2 flex gap-[2.5vw] w-[22vw] transform-[translate(-50%)] max-md:top-[7.5%] max-md:gap-[7.2727vw] max-md:w-[64vw]" data-plate-mark="" role="img" aria-label="Real Ethio">
              <span className="block mb-[-0.06em] w-[5.9192vw] pb-[0.06em] overflow-clip max-md:w-[17.2195vw]">
                <span className="block transform-[translateY(110%)] will-change-transform" data-plate-word="">
                  <GraphicIcon />
                </span>
              </span>
              <span className="block mb-[-0.06em] w-[13.5808vw] pb-[0.06em] overflow-clip max-md:w-[39.5078vw]">
                <span className="block transform-[translateY(110%)] will-change-transform" data-plate-word="">
                  <GraphicIcon2 />
                </span>
              </span>
            </div>
            <div className="absolute top-[calc(53.75%+0.5px)] left-[33%] h-[7px] w-[34%] bg-[#2a2a2a] [clip-path:inset(0_100%_0_0)] transform-[translateY(-50%)] max-md:top-[21%] max-md:left-[calc(50%+0.5px)] max-md:h-[58%] max-md:w-[7px] max-md:[clip-path:inset(0_0_100%_0)] max-md:transform-[translate(-50%)]" data-plate-track="" aria-hidden="true">
              <span className="absolute inset-0 bg-white transform-[scaleX(var(--p))] origin-left will-change-transform max-md:transform-[scaleY(var(--p))] max-md:origin-top" data-plate-fill="" />
            </div>
            <span className="absolute top-[57.3%] left-[calc(33%+var(--p)*34%)] mb-[-0.1em] pb-[0.1em] overflow-clip transform-[translate(-50%)] max-md:top-[calc(21%+var(--p)*58%)] max-md:left-[calc(50%+14px)] max-md:transform-[translateY(-50%)]" aria-hidden="true">
              <span className="block text-fluid-xs leading-[1.25] tracking-display lining-nums tabular-nums text-cream/40 transform-[translateY(110%)] will-change-transform" data-plate-num="">
                0
              </span>
            </span>
            <p className="plate__slogan absolute inset-x-0 top-[91%] text-center tracking-display text-pretty text-dune invisible max-md:top-[86.5%]" data-plate-slogan="">
              Your address in
              <br className="md:hidden" />
              {" Addis Ababa"}
            </p>
          </div>
        </div>
        <div className="sheet fixed inset-0 z-600 hidden overflow-hidden pointer-events-none" data-sheet="" aria-hidden="true">
          <div className="sheet__face absolute inset-0 flex items-end justify-center pb-[clamp(2rem,6vh,4rem)] bg-black text-cream transform-[translate3d(101%,0,0)] will-change-transform">
            <span className="sheet__line inline-block pb-[0.1em] overflow-hidden">
              <span className="sheet__name block font-sheet text-fluid-md leading-[1.2] tracking-display whitespace-nowrap uppercase transform-[translate3d(110%,0,0)] will-change-transform" data-sheet-name-text="">
                {"Terms & Conditions"}
              </span>
            </span>
          </div>
        </div>
        <div className="route-progress fixed top-0 left-0 z-601 h-px w-full bg-dune opacity-0 pointer-events-none transform-[scaleX(0)] origin-left" data-route-progress="" aria-hidden="true" />
        <SiteHeader />
        <main id="main">
          <LegalSection />
        </main>
        <Footer />
      </>
      <SiteEngine />
    </>
  );
}
