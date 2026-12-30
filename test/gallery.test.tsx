// The gallery in a page of a real browser on a real Pi: a pick colors the page and moves it to the theme's appearance,
// a search narrows the cards, and Pi default gives Pi's own colors back.
import assert from "node:assert/strict";
import { it } from "node:test";
import { componentPage } from "@earendil-works/pi-roam/v1/testing/component";
import { waitFor } from "@testing-library/dom";
import { ThemeGallery } from "../gallery.tsx";

const canvas = () =>
	getComputedStyle(document.documentElement).getPropertyValue("--semantic-color-background-canvas").trim();

const card = (id: string) => {
	const found = document.querySelector<HTMLButtonElement>(`[data-lumis-theme="${id}"]`);
	assert.ok(found, `the card of ${id}`);
	return found;
};

it("colors the page in the theme picked, in its appearance, and gives Pi's colors back", async () => {
	const page = await componentPage({ as: "owner", colorScheme: "light" });
	page.render(<ThemeGallery />);
	const search = await page.screen.findByPlaceholderText("Search themes");
	await page.loaded();
	const own = canvas();
	await page.user.type(search, "drac");
	await waitFor(() => assert.equal(document.querySelectorAll("[data-lumis-theme]").length, 2));
	// The device is light: a dark theme picked moves the page to dark, so the pick shows.
	await page.user.click(card("dracula"));
	await waitFor(() => assert.equal(canvas(), "#282a36"));
	assert.equal(document.documentElement.dataset.colorScheme, "dark");
	await waitFor(() => assert.equal(card("dracula").getAttribute("aria-pressed"), "true"));
	assert.equal(document.head.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.content, "#282a36");

	await page.user.clear(search);
	await page.user.type(search, "github light");
	await waitFor(() => card("github_light"));
	await page.user.click(card("github_light"));
	await waitFor(() => assert.equal(canvas(), "#ffffff"));
	assert.equal(document.documentElement.dataset.colorScheme, "light");

	await page.user.clear(search);
	await page.user.type(search, "pi default");
	await waitFor(() => assert.equal(document.querySelectorAll('[data-lumis-theme=""]').length, 2));
	const light = document.querySelector<HTMLButtonElement>('section[aria-label="Light"] [data-lumis-theme=""]');
	assert.ok(light);
	await page.user.click(light);
	await waitFor(() => assert.equal(canvas(), own));
});
