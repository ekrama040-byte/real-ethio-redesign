import Footer2 from "@/components/terms-conditions/layout/Footer2";
import FooterContactSection from "@/components/sections/FooterContactSection";
import FooterItem, { type FooterItemProps } from "@/components/ui/FooterItem";
import footerItemsContent from "@/content/terms-conditions-footer-items.json";

const footerItems = footerItemsContent as FooterItemProps[];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="footer relative z-3 bg-black text-white"
      data-module="footer"
      data-theme="dark"
      data-image-lag="0.6"
      data-content-lag="0.35"
      data-image-parallax="0.15"
      data-mouse-x="40"
      data-mouse-y="30"
    >
      <div className="footer__stage relative overflow-clip">
        <div className="absolute inset-0 z-0 will-change-transform" data-ref="bg" aria-hidden="true">
          <img
            className="absolute top-[var(--img-top,-2rem)] left-[var(--img-left,-2.5rem)] h-[var(--img-h,calc(100%+4rem))] w-[var(--img-w,calc(100%+5rem))] max-w-none object-cover object-[50%_100%]"
            src="/footer/footer-background-2400.webp"
            srcSet="/footer/footer-background-1400.webp 1400w, /footer/footer-background-2400.webp 2400w"
            sizes="100vw"
            alt=""
            loading="lazy"
            data-warm-near=""
            decoding="async"
            fetchPriority="low"
          />
        </div>
        <div className="absolute inset-0 z-2 bg-[rgb(0_0_0/calc(var(--veil)*var(--veil-max,0.7)))] backdrop-blur-[calc(var(--veil)*18px)] pointer-events-none" data-ref="veil" aria-hidden="true" />
        <div className="relative z-1 pt-[calc(var(--spacing-section)+9rem)] will-change-transform max-lg:pt-[calc(var(--spacing-section)+2.5rem)] max-md:pt-[26.97vw]" data-ref="body">
          <div className="grid gap-[clamp(5rem,3.5rem+7.5vw,9.375rem)] mx-auto w-full px-gutter pb-[clamp(3rem,2rem+4.4vw,5.3125rem)] max-lg:gap-24 max-md:gap-[12.67vw] max-md:px-[6.56vw] max-md:pb-[12.67vw]">
            <div className="flex items-start justify-between gap-16 max-lg:grid max-lg:grid-cols-1 max-lg:gap-[clamp(3rem,10vw,4.5rem)] max-md:gap-[15.05vw]">
              <div className="flex flex-col gap-[clamp(6rem,3.5rem+9.5vw,12.3125rem)] max-lg:contents">
                <div className="flex gap-[clamp(2.5rem,1.6rem+2.5vw,3.75rem)] max-lg:order-1 max-lg:grid max-lg:grid-cols-2 max-lg:gap-10 max-md:flex max-md:gap-[8.94vw]">
                  <Footer2 />
                  <div className="flex flex-col gap-6">
                    <p className="leading-[1.28] uppercase text-white/40">Properties</p>
                    <ul className="flex flex-col gap-4.5" data-ref="projects">
                      <li>
                        <a
                          className="relative inline-block leading-[1.25] underline-grow"
                          href="https://realethio.com/search-results/"
                          data-image="/site-menu/granvia-aerial-dusk-1-768x429.webp"
                          data-srcset="/site-menu/granvia-aerial-dusk-1.webp 2000w, /site-menu/granvia-aerial-dusk-1-300x167.webp 300w, /site-menu/granvia-aerial-dusk-1-1024x571.webp 1024w, /site-menu/granvia-aerial-dusk-1-768x429.webp 768w, /site-menu/granvia-aerial-dusk-1-1536x857.webp 1536w, /site-menu/granvia-aerial-dusk-1-1200x670.webp 1200w"
                          data-location="Bole, Addis Ababa"
                          data-latest=""
                          {...{
                            srcSet:
                              "/site-menu/granvia-aerial-dusk-1.webp 2000w, /site-menu/granvia-aerial-dusk-1-300x167.webp 300w, /site-menu/granvia-aerial-dusk-1-1024x571.webp 1024w, /site-menu/granvia-aerial-dusk-1-768x429.webp 768w, /site-menu/granvia-aerial-dusk-1-1536x857.webp 1536w, /site-menu/granvia-aerial-dusk-1-1200x670.webp 1200w",
                          }}
                        >
                          Bole Residence
                        </a>
                      </li>
                      <li>
                        <span
                          className="inline-block leading-[1.25] cursor-default"
                          data-image="/site-menu/la-vida-group-escala-brisbane-768x413.webp"
                          data-srcset="/site-menu/la-vida-group-escala-brisbane.webp 2400w, /site-menu/la-vida-group-escala-brisbane-300x161.webp 300w, /site-menu/la-vida-group-escala-brisbane-1024x550.webp 1024w, /site-menu/la-vida-group-escala-brisbane-768x413.webp 768w, /site-menu/la-vida-group-escala-brisbane-1536x826.webp 1536w, /site-menu/la-vida-group-escala-brisbane-2048x1101.webp 2048w, /site-menu/la-vida-group-escala-brisbane-1200x645.webp 1200w"
                          data-location="Old Airport, Addis Ababa"
                          data-blur=""
                          {...{
                            srcSet:
                              "/site-menu/la-vida-group-escala-brisbane.webp 2400w, /site-menu/la-vida-group-escala-brisbane-300x161.webp 300w, /site-menu/la-vida-group-escala-brisbane-1024x550.webp 1024w, /site-menu/la-vida-group-escala-brisbane-768x413.webp 768w, /site-menu/la-vida-group-escala-brisbane-1536x826.webp 1536w, /site-menu/la-vida-group-escala-brisbane-2048x1101.webp 2048w, /site-menu/la-vida-group-escala-brisbane-1200x645.webp 1200w",
                          }}
                        >
                          Old Airport Villas
                        </span>
                      </li>
                      <li>
                        <span
                          className="inline-block leading-[1.25] cursor-default"
                          data-image="/site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-768x429.webp"
                          data-srcset="/site-menu/la-vida-group-concrete-tower-pavilion-pond-garden.webp 2000w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-300x167.webp 300w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-1024x571.webp 1024w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-768x429.webp 768w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-1536x857.webp 1536w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-1200x670.webp 1200w"
                          data-location=""
                          data-blur=""
                          {...{
                            srcSet:
                              "/site-menu/la-vida-group-concrete-tower-pavilion-pond-garden.webp 2000w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-.webp 300w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--2.webp 1024w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--3.webp 768w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--5.webp 1536w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--4.webp 1200w",
                          }}
                        >
                          Kazanchis Suites
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <ul className="flex gap-3.75 max-lg:order-4 max-lg:justify-between max-lg:gap-x-6 max-lg:gap-y-4 max-md:order-3 md:max-lg:flex-wrap md:max-lg:pt-10 md:max-lg:border-t md:max-lg:border-white/40 lg:flex-col">
                  {footerItems.map((item, i) => (
                    <FooterItem key={i} {...item} />
                  ))}
                </ul>
              </div>
              <div className="flex flex-none flex-col gap-6 max-lg:order-2 max-lg:w-full max-md:order-4 max-md:items-center max-md:py-[15.05vw] max-md:border-y max-md:border-white/40">
                <p className="leading-[1.28] uppercase text-white/40">Featured property</p>
                <div className="footer__preview relative flex-none aspect-[313/467] w-[clamp(12rem,3.5rem+15vw,19.5625rem)] overflow-hidden cursor-pointer max-lg:aspect-16/10 max-lg:w-full max-md:aspect-[283/373] max-md:w-[56vw]" data-ref="preview" />
              </div>
              <FooterContactSection />
            </div>
            <div className="flex items-center justify-between gap-6 leading-[1.25] max-lg:grid max-lg:grid-cols-[auto_auto] max-md:flex max-md:flex-col max-md:gap-4.5">
              <a className="relative inline-block max-lg:col-start-1 max-lg:row-start-1 underline-grow" href="/privacy-policy">
                Privacy Policy
              </a>
              <p className="max-lg:col-span-full max-lg:row-start-2 max-lg:text-fluid-sm max-lg:text-white/40 max-md:order-3 max-md:text-center max-md:text-fluid-base max-md:text-white">
                {"© "}
                <span data-ref="year">2026</span>
                {" Real Ethio. "}
                <a className="relative inline-block max-lg:text-white underline-grow" href="https://realethio.com/" target="_blank" rel="noopener noreferrer">
                  Licensed Agency 14/673/381287/2006
                </a>
              </p>
              <a className="relative inline-block max-lg:col-start-2 max-lg:row-start-1 max-lg:justify-self-end max-md:order-2 underline-grow" href="/terms-conditions" data-barba-prevent="self" data-no-swup="">
                {"Terms & Conditions"}
              </a>
            </div>
          </div>
          <hr className="h-px w-full bg-white/40" />
          <div className="mx-auto w-full px-gutter pt-[clamp(3rem,2rem+4.4vw,5.3125rem)] max-md:pt-[12.67vw]">
            <div className="relative max-md:mx-auto max-md:w-[81.52vw]">
              <div className="footer__wordmark relative aspect-[4356.38/774.009] w-full bg-white" role="img" aria-label="Real Ethio">
                <canvas
                  className="absolute inset-0 h-full w-full"
                  data-module="tree-shadow"
                  data-ground-t="0"
                  aria-hidden="true"
                  data-settings={
                    '{"seed":7,"leaves":0.75,"twigs":0.5,"leafSize":1.2,"light":{"colA":"#CDC2B6","colB":"#B3A697","grad":0.5,"gradAngle":0,"opacity":0.9},"blur":2.25,"blurDepth":1.2,"shimmer":0.25,"edge":0.06,"grain":0,"fade":0,"fadeAngle":270,"loop":13,"wind":1.82,"gust":0.05,"desktop":[{"x":0.15,"y":0.55,"size":2.59,"rot":15,"cell":0,"phase":0.4,"sway":0.05,"bend":0.1,"depth":0.2,"flip":0,"opacity":0.85,"blurOff":0.9},{"x":0.38,"y":0.3,"size":2.9,"rot":200,"cell":1,"phase":2.1,"sway":0.05,"bend":0.14,"depth":0.5,"flip":1,"opacity":0.85,"blurOff":0.6},{"x":0.64,"y":0.75,"size":3,"rot":-30,"cell":2,"phase":3.6,"sway":0.05,"bend":0.1,"depth":0.3,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.9,"y":0.4,"size":3.4,"rot":160,"cell":4,"phase":5,"sway":0.05,"bend":0.12,"depth":0.6,"flip":1,"opacity":0.85,"blurOff":0.8}],"tablet":[{"x":0.1,"y":0.55,"size":3.2,"rot":15,"cell":0,"phase":0.4,"sway":0.05,"bend":0.1,"depth":0.2,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.38,"y":0.3,"size":2.9,"rot":200,"cell":1,"phase":2.1,"sway":0.05,"bend":0.14,"depth":0.5,"flip":1,"opacity":0.85,"blurOff":0.6},{"x":0.64,"y":0.75,"size":3,"rot":-30,"cell":2,"phase":3.6,"sway":0.05,"bend":0.1,"depth":0.3,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.9,"y":0.4,"size":3.4,"rot":160,"cell":4,"phase":5,"sway":0.05,"bend":0.12,"depth":0.6,"flip":1,"opacity":0.85,"blurOff":0.8}],"mobile":[{"x":0.1,"y":0.55,"size":3.2,"rot":15,"cell":0,"phase":0.4,"sway":0.05,"bend":0.1,"depth":0.2,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.38,"y":0.3,"size":2.9,"rot":200,"cell":1,"phase":2.1,"sway":0.05,"bend":0.14,"depth":0.5,"flip":1,"opacity":0.85,"blurOff":0.6},{"x":0.64,"y":0.75,"size":3,"rot":-30,"cell":2,"phase":3.6,"sway":0.05,"bend":0.1,"depth":0.3,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.9,"y":0.4,"size":3.4,"rot":160,"cell":4,"phase":5,"sway":0.05,"bend":0.12,"depth":0.6,"flip":1,"opacity":0.85,"blurOff":0.8}]}'
                  }
                />
              </div>
              <div className="footer__vines absolute top-[-39.521%] left-[-6.4997%] z-1 aspect-[2000/527] w-[106.553%] pointer-events-none" data-module="vines" aria-hidden="true">
                <img
                  className="absolute inset-0 h-full w-full"
                  data-ref="img"
                  src="/footer/footer-wordmark-vines.webp"
                  srcSet="/footer/footer-wordmark-vines-800.webp 800w, /footer/footer-wordmark-vines-1200.webp 1200w, /footer/footer-wordmark-vines-1600.webp 1600w, /footer/footer-wordmark-vines.webp 2000w"
                  sizes="95vw"
                  data-growth="https://lavidagroup.com.au/wp-content/themes/lavida/img/footer/footer-wordmark-vines-growth.png"
                  width="2000"
                  height="527"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
