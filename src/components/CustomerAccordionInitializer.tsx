"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function CustomerAccordionInitializer() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const items = document.querySelectorAll('.homeexp_customer_accordion_item');

    const clickHandlers: { el: Element; handler: () => void }[] = [];
    const keydownHandlers: { el: Element; handler: (e: KeyboardEvent) => void }[] = [];

    items.forEach((item, index) => {
      const header = item.querySelector('.homeexp_customer-accordion-header');
      const content = item.querySelector('.homeexp_accordion_content') as HTMLElement | null;

      if (!header || !content) return;

      // Give every header/content a UNIQUE id
      header.id = `accordion-header-${index + 1}`;
      content.id = `accordion-content-${index + 1}`;
      header.setAttribute('aria-controls', content.id);
      content.setAttribute('aria-labelledby', header.id);

      // Strip any leftover Webflow inline styles that fight the CSS
      content.style.removeProperty('display');
      content.style.removeProperty('height');

      // Open the first item by default
      if (index === 0) {
        item.classList.add('is-open');
        header.setAttribute('aria-expanded', 'true');
      } else {
        item.classList.remove('is-open');
        header.setAttribute('aria-expanded', 'false');
      }

      const toggle = () => {
        const wasOpen = item.classList.contains('is-open');

        // Close all
        items.forEach(other => {
          other.classList.remove('is-open');
          const otherHeader = other.querySelector('.homeexp_customer-accordion-header');
          if (otherHeader) {
            otherHeader.setAttribute('aria-expanded', 'false');
          }
        });

        // Open this one if it wasn't already open
        if (!wasOpen) {
          item.classList.add('is-open');
          header.setAttribute('aria-expanded', 'true');
        }
      };

      header.addEventListener('click', toggle);
      clickHandlers.push({ el: header, handler: toggle });

      const keydownHandler = (e: any) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      };
      header.addEventListener('keydown', keydownHandler);
      keydownHandlers.push({ el: header, handler: keydownHandler });
    });

    return () => {
      clickHandlers.forEach(({ el, handler }) => el.removeEventListener('click', handler));
      keydownHandlers.forEach(({ el, handler }) => el.removeEventListener('keydown', handler as any));
    };
  }, [pathname]);

  return null;
}
