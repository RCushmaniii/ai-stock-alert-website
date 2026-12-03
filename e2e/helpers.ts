import type { Page } from "@playwright/test";

/**
 * On mobile viewports the header's nav links, theme toggle, and language
 * switcher live inside a collapsed menu (max-h-0 + overflow-hidden), so they
 * are in the DOM but not clickable until the menu is opened. On desktop the
 * toggle is display:none and this is a no-op.
 *
 * Mobile nav links close the menu when clicked, so call this again before
 * each header interaction that follows a navigation.
 */
export async function openMobileMenuIfPresent(page: Page) {
  const toggle = page.getByRole("button", { name: /toggle menu/i });
  if (await toggle.isVisible()) {
    await toggle.click();
  }
}
