import MenuPanelSection from "@/components/terms-conditions/sections/MenuPanelSection";
import Navigation from "@/components/terms-conditions/layout/Navigation";
import SiteMenuItem, { type SiteMenuItemProps } from "@/components/ui/SiteMenuItem";
import siteMenuItemsContent from "@/content/terms-conditions-site-menu-items.json";

const siteMenuItems = siteMenuItemsContent as SiteMenuItemProps[];

export default function SiteMenu() {
  return (
    <div className="menu" id="site-menu" data-module="menu" data-cue-source="" data-state="latest" aria-hidden="true">
      <div className="menu__preview" data-ref="preview">
        <span className="menu__line menu__line--a" aria-hidden="true" />
        <span className="menu__line menu__line--b" aria-hidden="true" />
        <span className="menu__line menu__line--c" aria-hidden="true" />
        <span className="menu__line menu__line--v" aria-hidden="true" />
        <a
          className="menu__image"
          data-ref="image"
          href="https://realethio.com/search-results/"
          aria-label="View project"
        >
          <div className="menu__shots" data-ref="shots" />
        </a>
        <div className="menu__panel menu__panel--latest" data-panel="latest" data-cue-source="">
          <p className="menu__eyebrow t-base">
            <span
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.21"
              data-reverse-speed="7"
            >
              Featured Residence
            </span>
          </p>
          <div className="menu__latest">
            <p
              className="menu__title t-2xl"
              data-module="reveal"
              data-duration="0.7"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.27"
              data-reverse-speed="7"
            >
              Bole Residence
            </p>
            <p
              className="menu__loc t-base"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.33"
              data-reverse-speed="7"
            >
              Bole, Addis Ababa
            </p>
          </div>
        </div>
        <div className="menu__panel menu__panel--projects" data-panel="projects" data-cue-source="" inert>
          <p className="menu__eyebrow t-base">
            <span
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.21"
              data-reverse-speed="7"
            >
              Featured Properties
            </span>
          </p>
          <ul className="menu__projects" data-ref="projects">
            <li>
              <a
                className="menu__project"
                href="https://realethio.com/search-results/"
                data-latest=""
                data-transition-title="Bole Residence"
                data-transition-meta="Bole, Addis Ababa"
                data-image="/site-menu/granvia-aerial-dusk-1-1024x571.webp"
                data-srcset="/site-menu/granvia-aerial-dusk-1.webp 2000w, /site-menu/granvia-aerial-dusk-1-300x167.webp 300w, /site-menu/granvia-aerial-dusk-1-1024x571.webp 1024w, /site-menu/granvia-aerial-dusk-1-768x429.webp 768w, /site-menu/granvia-aerial-dusk-1-1536x857.webp 1536w, /site-menu/granvia-aerial-dusk-1-1200x670.webp 1200w"
                data-title="Bole Residence"
                data-location="Bole, Addis Ababa"
                {...{
                  srcSet:
                    "/site-menu/granvia-aerial-dusk-1.webp 2000w, /site-menu/granvia-aerial-dusk-1-300x167.webp 300w, /site-menu/granvia-aerial-dusk-1-1024x571.webp 1024w, /site-menu/granvia-aerial-dusk-1-768x429.webp 768w, /site-menu/granvia-aerial-dusk-1-1536x857.webp 1536w, /site-menu/granvia-aerial-dusk-1-1200x670.webp 1200w",
                }}
              >
                <span
                  className="menu__project-name"
                  data-module="reveal"
                  data-duration="0.7"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.27"
                  data-reverse-speed="7"
                >
                  Bole Residence
                </span>
                <span
                  className="menu__project-loc"
                  data-module="reveal"
                  data-duration="0.7"
                  data-reveal="lines"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.3"
                  data-reverse-speed="7"
                >
                  Bole, Addis Ababa
                </span>
              </a>
            </li>
            <li>
              <a
                className="menu__project"
                aria-disabled="true"
                data-blur=""
                data-transition-title="Old Airport Villas"
                data-transition-meta="Old Airport, Addis Ababa"
                data-image="/site-menu/la-vida-group-escala-brisbane-1024x550.webp"
                data-srcset="/site-menu/la-vida-group-escala-brisbane.webp 2400w, /site-menu/la-vida-group-escala-brisbane-300x161.webp 300w, /site-menu/la-vida-group-escala-brisbane-1024x550.webp 1024w, /site-menu/la-vida-group-escala-brisbane-768x413.webp 768w, /site-menu/la-vida-group-escala-brisbane-1536x826.webp 1536w, /site-menu/la-vida-group-escala-brisbane-2048x1101.webp 2048w, /site-menu/la-vida-group-escala-brisbane-1200x645.webp 1200w"
                data-title="Old Airport Villas"
                data-location="Old Airport, Addis Ababa"
                {...{
                  srcSet:
                    "/site-menu/la-vida-group-escala-brisbane.webp 2400w, /site-menu/la-vida-group-escala-brisbane-300x161.webp 300w, /site-menu/la-vida-group-escala-brisbane-1024x550.webp 1024w, /site-menu/la-vida-group-escala-brisbane-768x413.webp 768w, /site-menu/la-vida-group-escala-brisbane-1536x826.webp 1536w, /site-menu/la-vida-group-escala-brisbane-2048x1101.webp 2048w, /site-menu/la-vida-group-escala-brisbane-1200x645.webp 1200w",
                }}
              >
                <span
                  className="menu__project-name"
                  data-module="reveal"
                  data-duration="0.7"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.33"
                  data-reverse-speed="7"
                >
                  Old Airport Villas
                </span>
                <span
                  className="menu__project-loc"
                  data-module="reveal"
                  data-duration="0.7"
                  data-reveal="lines"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.36"
                  data-reverse-speed="7"
                >
                  Old Airport, Addis Ababa
                </span>
              </a>
            </li>
            <li>
              <a
                className="menu__project"
                aria-disabled="true"
                data-blur=""
                data-transition-title="Kazanchis Suites"
                data-transition-meta=""
                data-image="/site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-1024x571.webp"
                data-srcset="/site-menu/la-vida-group-concrete-tower-pavilion-pond-garden.webp 2000w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-300x167.webp 300w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-1024x571.webp 1024w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-768x429.webp 768w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-1536x857.webp 1536w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-1200x670.webp 1200w"
                data-title="Kazanchis Suites"
                data-location=""
                {...{
                  srcSet:
                    "/site-menu/la-vida-group-concrete-tower-pavilion-pond-garden.webp 2000w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden-.webp 300w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--2.webp 1024w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--3.webp 768w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--5.webp 1536w, /site-menu/la-vida-group-concrete-tower-pavilion-pond-garden--4.webp 1200w",
                }}
              >
                <span
                  className="menu__project-name"
                  data-module="reveal"
                  data-duration="0.7"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.39"
                  data-reverse-speed="7"
                >
                  Kazanchis Suites
                </span>
                <span
                  className="menu__project-loc"
                  data-module="reveal"
                  data-duration="0.7"
                  data-reveal="lines"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.42"
                  data-reverse-speed="7"
                />
              </a>
            </li>
          </ul>
        </div>
        <div className="menu__panel menu__panel--about" data-panel="about" data-cue-source="" inert>
          <p className="menu__eyebrow t-base">
            <span
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.21"
              data-reverse-speed="7"
            >
              Our Mission
            </span>
          </p>
          <div className="menu__cell menu__cell--left menu__cell--upper">
            <p
              className="menu__statement t-lg"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.27"
              data-reverse-speed="7"
            >
              Verified residences and trusted property care in Addis Ababa.
            </p>
          </div>
          <div className="menu__band">
            <div className="menu__mark-mask" role="img" aria-label="Real Ethio">
              <div
                className="menu__mark"
                data-module="reveal"
                data-duration="0.7"
                data-reveal="self"
                data-y="101%"
                data-fade="false"
                data-when="cue"
                data-cue="menu:0.5"
                data-delay="0.3"
                data-reverse-speed="7"
              />
            </div>
            <img
              className="menu__fence"
              src="/site-menu/wooden-fence.webp"
              width="1440"
              height="483"
              alt=""
              loading="lazy"
              decoding="async"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="self"
              data-y="101%"
              data-fade="false"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.39"
              data-reverse-speed="7"
            />
          </div>
        </div>
        <MenuPanelSection />
      </div>
      <div className="menu__nav-panel">
        <Navigation />
        <hr className="menu__rule" aria-hidden="true" />
        <ul className="menu__social">
          {siteMenuItems.map((item, i) => (
            <SiteMenuItem key={i} {...item} />
          ))}
        </ul>
      </div>
    </div>
  );
}
