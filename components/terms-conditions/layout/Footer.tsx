import Footer2 from "@/components/terms-conditions/layout/Footer2";
import FooterContactSection from "@/components/sections/FooterContactSection";
import FooterItem, { type FooterItemProps } from "@/components/ui/FooterItem";
import footerItemsContent from "@/content/terms-conditions-footer-items.json";

const footerItems = footerItemsContent as FooterItemProps[];

export default function Footer() {
  return (
    <footer
      className="footer"
      data-module="footer"
      data-theme="dark"
      data-image-lag="0.6"
      data-content-lag="0.35"
      data-image-parallax="0.15"
      data-mouse-x="40"
      data-mouse-y="30"
    >
      <div className="footer__stage">
        <div className="footer__bg" data-ref="bg" aria-hidden="true">
          <img
            className="footer__img"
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
        <div className="footer__veil" data-ref="veil" aria-hidden="true" />
        <div className="footer__body" data-ref="body">
          <div className="container container--bleed footer__content">
            <div className="footer__main">
              <div className="footer__left">
                <div className="footer__cols">
                  <Footer2 />
                  <div className="footer__group">
                    <p className="footer__label">Properties</p>
                    <ul className="footer__list" data-ref="projects">
                      <li>
                        <a
                          className="footer__link"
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
                          className="footer__item"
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
                          className="footer__item"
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
                <ul className="footer__social">
                  {footerItems.map((item, i) => (
                    <FooterItem key={i} {...item} />
                  ))}
                </ul>
              </div>
              <div className="footer__group footer__latest">
                <p className="footer__label">Featured property</p>
                <div className="footer__preview" data-ref="preview" />
              </div>
              <FooterContactSection />
            </div>
            <div className="footer__legal">
              <a className="footer__link" href="/privacy-policy">
                Privacy Policy
              </a>
              <p>
                {"© "}
                <span data-ref="year">2026</span>
                {" Real Ethio. "}
                <a className="footer__link" href="https://realethio.com/" target="_blank" rel="noopener noreferrer">
                  Licensed Agency 14/673/381287/2006
                </a>
              </p>
              <a className="footer__link" href="/terms-conditions" data-barba-prevent="self" data-no-swup="">
                {"Terms & Conditions"}
              </a>
            </div>
          </div>
          <hr className="footer__rule" />
          <div className="container container--bleed footer__mark">
            <div className="footer__brand">
              <div className="footer__wordmark" role="img" aria-label="Real Ethio">
                <canvas
                  className="footer__dapple"
                  data-module="tree-shadow"
                  data-ground-t="0"
                  aria-hidden="true"
                  data-settings={
                    '{"seed":7,"leaves":0.75,"twigs":0.5,"leafSize":1.2,"light":{"colA":"#CDC2B6","colB":"#B3A697","grad":0.5,"gradAngle":0,"opacity":0.9},"blur":2.25,"blurDepth":1.2,"shimmer":0.25,"edge":0.06,"grain":0,"fade":0,"fadeAngle":270,"loop":13,"wind":1.82,"gust":0.05,"desktop":[{"x":0.15,"y":0.55,"size":2.59,"rot":15,"cell":0,"phase":0.4,"sway":0.05,"bend":0.1,"depth":0.2,"flip":0,"opacity":0.85,"blurOff":0.9},{"x":0.38,"y":0.3,"size":2.9,"rot":200,"cell":1,"phase":2.1,"sway":0.05,"bend":0.14,"depth":0.5,"flip":1,"opacity":0.85,"blurOff":0.6},{"x":0.64,"y":0.75,"size":3,"rot":-30,"cell":2,"phase":3.6,"sway":0.05,"bend":0.1,"depth":0.3,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.9,"y":0.4,"size":3.4,"rot":160,"cell":4,"phase":5,"sway":0.05,"bend":0.12,"depth":0.6,"flip":1,"opacity":0.85,"blurOff":0.8}],"tablet":[{"x":0.1,"y":0.55,"size":3.2,"rot":15,"cell":0,"phase":0.4,"sway":0.05,"bend":0.1,"depth":0.2,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.38,"y":0.3,"size":2.9,"rot":200,"cell":1,"phase":2.1,"sway":0.05,"bend":0.14,"depth":0.5,"flip":1,"opacity":0.85,"blurOff":0.6},{"x":0.64,"y":0.75,"size":3,"rot":-30,"cell":2,"phase":3.6,"sway":0.05,"bend":0.1,"depth":0.3,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.9,"y":0.4,"size":3.4,"rot":160,"cell":4,"phase":5,"sway":0.05,"bend":0.12,"depth":0.6,"flip":1,"opacity":0.85,"blurOff":0.8}],"mobile":[{"x":0.1,"y":0.55,"size":3.2,"rot":15,"cell":0,"phase":0.4,"sway":0.05,"bend":0.1,"depth":0.2,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.38,"y":0.3,"size":2.9,"rot":200,"cell":1,"phase":2.1,"sway":0.05,"bend":0.14,"depth":0.5,"flip":1,"opacity":0.85,"blurOff":0.6},{"x":0.64,"y":0.75,"size":3,"rot":-30,"cell":2,"phase":3.6,"sway":0.05,"bend":0.1,"depth":0.3,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.9,"y":0.4,"size":3.4,"rot":160,"cell":4,"phase":5,"sway":0.05,"bend":0.12,"depth":0.6,"flip":1,"opacity":0.85,"blurOff":0.8}]}'
                  }
                />
              </div>
              <div className="footer__vines" data-module="vines" aria-hidden="true">
                <img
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
