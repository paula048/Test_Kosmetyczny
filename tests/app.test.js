import { Cosmetic, Ingredient, loadPage_productList } from "../app/app.js";

describe("Cosmetic and Ingredient classes", () => {
    test("Cosmetic can store ingredients", () => {
        const cream = new Cosmetic("Krem testowy", "/produkt/1");
        const ing = new Ingredient("Aqua");
        cream.addIngredients([ing]);
        expect(cream.ingredients[0].name).toBe("Aqua");
    });

    test("Ingredient can store categories", () => {
        const ing = new Ingredient("Alcohol");
        ing.addCategory("irritant");
        expect(ing.categories).toContain("irritant");
    });
});

// UWAGA: tego testu nie uruchamiaj bez serwera
describe("loadPage_productList fetch", () => {
    test("should fetch HTML from server", async () => {
        const html = await loadPage_productList(1);
        expect(typeof html).toBe("string");
        expect(html.length).toBeGreaterThan(100);
    }, 10000);
});



describe("Cosmetic class", () => {
  test("should create Cosmetic object with default values", () => {
    const c = new Cosmetic("Cream", "http://example.com");
    expect(c.name).toBe("Cream");
    expect(c.link).toBe("http://example.com");
    expect(c.imageUrl).toBe("");
    expect(c.ingredients).toEqual([]);
  });

  test("should add ingredients", () => {
    const c = new Cosmetic("Cream", "http://example.com");
    c.addIngredients(["Water", "Glycerin"]);
    expect(c.ingredients).toEqual(["Water", "Glycerin"]);
  });
});
