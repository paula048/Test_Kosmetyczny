export async function loadPage_productList(page) {
    try {
        const response = await fetch(`http://localhost:3000/fetch-html?page=${page}`);
        const html = await response.text();
        console.log("Fetched HTML length:", html.length);
        return html;
    } catch (error) {
        console.error("Error fetching HTML:", error);
        throw error;
    }
}

export class Cosmetic {
    constructor(name, link, imageUrl = "") {
        this.name = name;
        this.link = link;
        this.ingredients = [];
        this.imageUrl = imageUrl;
    }
    addIngredients(ingredients) {
        this.ingredients = ingredients;
    }
}

export class Ingredient {
    constructor(name) {
        this.name = name;
        this.categories = [];
    }
    addCategory(category) {
        this.categories.push(category);
    }
}
