"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    Splide?: any;
    splide?: any;
  }
}

export default function SplideInitializer() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    let activeInstances: any[] = [];

    let retryTimer: any = null;

    const init = () => {
      console.log("SplideInitializer: window.Splide =", typeof window.Splide, "window.splide =", typeof window.splide);
      if (window.splide) {
        console.log("window.splide.Extensions:", window.splide.Extensions);
      }
      if (!window.Splide || !window.splide?.Extensions) {
        retryTimer = setTimeout(init, 50);
        return;
      }

      const SplideClass = window.Splide;

      // 1. Initialize #logos9
      const logos9 = document.querySelector("#logos9");
      if (logos9 && !logos9.classList.contains("is-initialized")) {
        const splide = new SplideClass(logos9, {
          type: 'loop',
          autoWidth: true,
          arrows: false,
          pagination: false,
          gap: '3.75rem',
          drag: false,
          focus: 'center',
          autoScroll: {
            autoStart: true,
            speed: 0.4,
            pauseOnHover: false,
            pauseOnFocus: false,
          },
          breakpoints: {
            991: {
              gap: '2rem',
              autoScroll: { speed: 0.6 },
            },
            640: {
              gap: '1.5rem',
              autoScroll: { speed: 0.6 },
            },
          },
        });
        splide.mount(window.splide?.Extensions);
        activeInstances.push(splide);
      }

      // 2. Initialize #logos2
      const logos2 = document.querySelectorAll("#logos2");
      logos2.forEach((el) => {
        if (el.classList.contains("is-initialized")) return;
        const splide = new SplideClass(el, {
          autoWidth: true,
          perPage: 7.5,
          arrows: false,
          pagination: false,
          focus: 'center',
          direction: 'rtl',
          gap: '3.75rem',
          type: 'loop',
          autoScroll: {
            autoStart: true,
            speed: 0.3,
            pauseOnHover: false,
          },
          breakpoints: {
            1320: { perPage: 7.5 },
            1080: { perPage: 5 },
            992: { perPage: 4 },
            780: { perPage: 3 },
            640: {
              perPage: 3,
              gap: '1.5rem',
              autoScroll: { speed: 0.6, pauseOnHover: false },
            },
          },
        });
        splide.mount(window.splide?.Extensions);
        activeInstances.push(splide);
      });

      // 3. Initialize testimonials components (.homeexp_testimonials_component)
      const testimonials = document.querySelectorAll(".homeexp_testimonials_component");
      testimonials.forEach((component) => {
        const logosRoot = component.querySelector(".homeexp_testimonials_logos-slider.splide");
        const testiRoot = component.querySelector(".home_testimonials_splide.splide");

        if (!logosRoot || !testiRoot || logosRoot.classList.contains("is-initialized")) return;

        // Assign logo slide indices
        const initialLogoSlides = logosRoot.querySelectorAll(".splide__slide");
        initialLogoSlides.forEach((slide, idx) => {
          slide.setAttribute("data-logo-index", String(idx));
        });

        const logosSplide = new SplideClass(logosRoot, {
          type: 'slide',
          isNavigation: true,
          arrows: false,
          pagination: false,
          drag: false,
          perPage: 5,
          gap: 16,
          focus: 0,
          breakpoints: {
            768: {
              type: 'loop',
              autoWidth: true,
              focus: 0,
              perMove: 1,
              drag: true,
              snap: true,
              arrows: false,
              pagination: false,
              clones: 3,
              gap: 24,
            },
          },
        });

        const testiSplide = new SplideClass(testiRoot, {
          type: 'loop',
          pagination: false,
          arrows: false,
          gap: '1rem',
          perMove: 1,
          focus: 0,
          drag: true,
          flickMaxPages: 1,
          flickPower: 100,
          autoplay: true,
          interval: 4450,
          pauseOnInteraction: false,
          resetProgress: false,
          pauseOnHover: false,
          pauseOnFocus: false,
          breakpoints: {
            768: { focus: 0 },
          },
        });

        testiSplide.sync(logosSplide);
        logosSplide.mount();
        testiSplide.mount();

        activeInstances.push(logosSplide);
        activeInstances.push(testiSplide);

        // Progress animation logic
        const resetBar = (bar: HTMLElement) => {
          if (!bar) return;
          bar.classList.remove("is-animating");
          bar.style.opacity = "0";
          bar.style.transform = "translateX(0%)";
        };

        const triggerAnimation = (bar: HTMLElement) => {
          if (!bar) return;
          resetBar(bar);
          void bar.offsetWidth; // trigger reflow
          setTimeout(() => {
            bar.style.opacity = "";
            bar.style.transform = "";
            bar.classList.add("is-animating");
          }, 50);
        };

        const animateActiveSlides = () => {
          const activeLogoSlides = logosRoot.querySelectorAll(".splide__slide.is-active");
          activeLogoSlides.forEach((slide) => {
            const logoBar = slide.querySelector(".homeexp_testimonials_progress-bar") as HTMLElement;
            if (logoBar) triggerAnimation(logoBar);
          });

          const mobileBar = component.querySelector(".homeexp_testimonials_progress-bar.is-mobile") as HTMLElement;
          if (mobileBar) triggerAnimation(mobileBar);
        };

        const resetAllBars = () => {
          component.querySelectorAll(".homeexp_testimonials_progress-bar").forEach((bar) => resetBar(bar as HTMLElement));
        };

        const fixLogoActiveClass = () => {
          const currentIndex = testiSplide.index;
          logosRoot.querySelectorAll(".splide__slide.is-active").forEach((slide) => {
            slide.classList.remove("is-active");
          });
          logosRoot.querySelectorAll(`.splide__slide[data-logo-index="${currentIndex}"]`).forEach((slide) => {
            slide.classList.add("is-active");
          });
        };

        testiSplide.on("move", resetAllBars);
        testiSplide.on("moved", () => {
          setTimeout(() => {
            fixLogoActiveClass();
            animateActiveSlides();
          }, 0);
        });

        setTimeout(() => {
          fixLogoActiveClass();
          animateActiveSlides();
        }, 100);
      });

      // 4. Fallback for other general .splide sliders
      const otherSplides = document.querySelectorAll(".splide:not(#logos9):not(#logos2):not(.homeexp_testimonials_logos-slider):not(.home_testimonials_splide)");
      otherSplides.forEach((el) => {
        if (el.classList.contains("is-initialized")) return;
        
        try {
          const splide = new SplideClass(el, {
            type: "loop",
            arrows: false,
            pagination: false,
            autoWidth: true,
            gap: "2.75rem",
            autoScroll: {
              autoStart: true,
              speed: 0.4,
              pauseOnHover: false,
            }
          });
          splide.mount(window.splide?.Extensions);
          activeInstances.push(splide);
        } catch (err) {
          console.warn("Could not initialize generic Splide:", err);
        }
      });
    };

    // Small delay to allow scripts to load and DOM to commit
    const timer = setTimeout(() => {
      init();
    }, 150);

    return () => {
      clearTimeout(timer);
      if (retryTimer) clearTimeout(retryTimer);
      activeInstances.forEach((inst) => {
        try {
          inst.destroy();
        } catch (e) {}
      });
    };
  }, [pathname]);

  return null;
}
