"use client";

import { useEffect } from "react";

export default function HeaderDropdownController() {
  useEffect(() => {
    // --- Desktop Dropdowns ---
    const listItems = document.querySelectorAll<HTMLElement>(".nav-25_list_item");
    const navWrap = document.querySelector<HTMLElement>(".nav-25_middle_wrap");
    const blurOverlay = document.querySelector<HTMLElement>(".nav-blur-overlay");

    let activeCloseTimer: NodeJS.Timeout | null = null;

    function openDropdown(item: HTMLElement) {
      if (activeCloseTimer) {
        clearTimeout(activeCloseTimer);
        activeCloseTimer = null;
      }

      // Close other open dropdowns immediately
      listItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("trigger-enter", "trigger-enter-active");
          const otherToggle = other.querySelector<HTMLElement>(".nav-25_dpdown-toggle");
          const otherIcon = other.querySelector<HTMLElement>(".nav-25_dpdown-toggle_icon");
          if (otherToggle) otherToggle.classList.remove("toggle-active");
          if (otherIcon) otherIcon.classList.remove("icon-rotated");
        }
      });

      item.classList.add("trigger-enter");
      setTimeout(() => {
        if (item.classList.contains("trigger-enter")) {
          item.classList.add("trigger-enter-active");
          if (blurOverlay) {
            blurOverlay.style.opacity = "1";
            blurOverlay.style.visibility = "visible";
          }
        }
      }, 50);

      const toggle = item.querySelector<HTMLElement>(".nav-25_dpdown-toggle");
      const icon = item.querySelector<HTMLElement>(".nav-25_dpdown-toggle_icon");
      if (toggle) toggle.classList.add("toggle-active");
      if (icon) icon.classList.add("icon-rotated");
    }

    function closeDropdown(item: HTMLElement) {
      activeCloseTimer = setTimeout(() => {
        item.classList.remove("trigger-enter", "trigger-enter-active");
        const toggle = item.querySelector<HTMLElement>(".nav-25_dpdown-toggle");
        const icon = item.querySelector<HTMLElement>(".nav-25_dpdown-toggle_icon");
        if (toggle) toggle.classList.remove("toggle-active");
        if (icon) icon.classList.remove("icon-rotated");

        const anyOpen = document.querySelector(".nav-25_list_item.trigger-enter");
        if (!anyOpen && blurOverlay) {
          blurOverlay.style.opacity = "0";
          blurOverlay.style.visibility = "hidden";
        }
      }, 150);
    }

    listItems.forEach((item) => {
      const handleEnter = () => openDropdown(item);
      const handleLeave = (e: MouseEvent | PointerEvent) => {
        const dropdown = item.querySelector<HTMLElement>(".nav-25_dpdown");
        if (dropdown && e.relatedTarget && dropdown.contains(e.relatedTarget as Node)) {
          return;
        }
        closeDropdown(item);
      };

      item.addEventListener("pointerenter", handleEnter);
      item.addEventListener("mouseenter", handleEnter);
      item.addEventListener("pointerleave", handleLeave);
      item.addEventListener("mouseleave", handleLeave);

      const dropdown = item.querySelector<HTMLElement>(".nav-25_dpdown");
      if (dropdown) {
        dropdown.addEventListener("pointerenter", () => {
          if (activeCloseTimer) {
            clearTimeout(activeCloseTimer);
            activeCloseTimer = null;
          }
          item.classList.add("trigger-enter", "trigger-enter-active");
        });
        dropdown.addEventListener("mouseenter", () => {
          if (activeCloseTimer) {
            clearTimeout(activeCloseTimer);
            activeCloseTimer = null;
          }
          item.classList.add("trigger-enter", "trigger-enter-active");
        });
        dropdown.addEventListener("pointerleave", (e) => {
          if (e.relatedTarget && item.contains(e.relatedTarget as Node)) {
            return;
          }
          closeDropdown(item);
        });
        dropdown.addEventListener("mouseleave", (e) => {
          if (e.relatedTarget && item.contains(e.relatedTarget as Node)) {
            return;
          }
          closeDropdown(item);
        });
      }
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuIcon = document.querySelector<HTMLElement>(".nav-25_mobile_menu-icon");
    const mobileMenu = document.querySelector<HTMLElement>(".nav-25_mobile-menu");
    const mobileMenuClose = document.querySelectorAll<HTMLElement>(".nav-25_mobile-menu_close");

    function toggleMobileMenu() {
      if (!mobileMenu) return;
      const isOpen = mobileMenu.style.display === "flex";
      if (isOpen) {
        mobileMenu.style.display = "none";
        mobileMenu.style.opacity = "0";
        if (mobileMenuIcon) mobileMenuIcon.classList.remove("is-open");
      } else {
        mobileMenu.style.display = "flex";
        mobileMenu.style.opacity = "1";
        if (mobileMenuIcon) mobileMenuIcon.classList.add("is-open");
      }
    }

    if (mobileMenuIcon) {
      mobileMenuIcon.addEventListener("click", toggleMobileMenu);
    }
    mobileMenuClose.forEach((closeBtn) => {
      closeBtn.addEventListener("click", () => {
        if (mobileMenu) {
          mobileMenu.style.display = "none";
          mobileMenu.style.opacity = "0";
          if (mobileMenuIcon) mobileMenuIcon.classList.remove("is-open");
        }
      });
    });

    // Mobile Sub-panes (Product, Customers, Solutions, Resources, Company)
    const mobilePanes: Record<string, { toggleId: string; paneId: string; backId: string }> = {
      product: {
        toggleId: "nav-mobile-product-toggle",
        paneId: "nav-mobile-product-pane",
        backId: "nav-mobile-back-product",
      },
      customers: {
        toggleId: "nav-mobile-customers-toggle",
        paneId: "nav-mobile-customers-pane",
        backId: "nav-mobile-back-customers",
      },
      solutions: {
        toggleId: "nav-mobile-solutions-toggle",
        paneId: "nav-mobile-solutions-pane",
        backId: "nav-mobile-back-solutions",
      },
      resources: {
        toggleId: "nav-mobile-resources-toggle",
        paneId: "nav-mobile-resources-pane",
        backId: "nav-mobile-back-resources",
      },
      company: {
        toggleId: "nav-mobile-company-toggle",
        paneId: "nav-mobile-company-pane",
        backId: "nav-mobile-back-company",
      },
    };

    Object.values(mobilePanes).forEach(({ toggleId, paneId, backId }) => {
      const toggleEl = document.getElementById(toggleId);
      const paneEl = document.getElementById(paneId);
      const backEl = document.getElementById(backId);

      if (toggleEl && paneEl) {
        toggleEl.addEventListener("click", () => {
          paneEl.style.display = "flex";
          paneEl.style.left = "0%";
        });
      }

      if (backEl && paneEl) {
        backEl.addEventListener("click", () => {
          paneEl.style.left = "102%";
          setTimeout(() => {
            paneEl.style.display = "none";
          }, 300);
        });
      }
    });

    return () => {
      if (activeCloseTimer) clearTimeout(activeCloseTimer);
    };
  }, []);

  return null;
}
