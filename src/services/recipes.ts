import { Recipe } from "@/src/lib/types/recipes/recipe";

const API_URL = 'https://www.thecocktaildb.com/api/json/v1/1'

export async function getRecipes(): Promise<Recipe[]> {

    const res = await fetch( `${API_URL}/random.php` );
    const data = await res.json();
    
    return data.drinks.map((r:any) => ({
            id: r.idDrink,
            name: r.strDrink,
            time: 30,
            ingredients: [
                {
                    name: r.strIngredient1 ?? 'No ingrediente',
                    quantity: r.strMeasure1 ?? 'No ingrediente'
                },
                {
                    name: r.strIngredient2 ?? 'No ingrediente',
                    quantity: r.strMeasure2 ?? 'No ingrediente'
                },
                {
                    name: r.strIngredient3 ?? 'No ingrediente',
                    quantity: r.strMeasure3 ?? 'No ingrediente'
                },
                {
                    name: r.strIngredient4 ?? 'No ingrediente',
                    quantity: r.strMeasure4 ?? 'No ingrediente'
                }
            ],
            imageUrl: r.strDrinkThumb,
            description: r.strInstructions
    }));
}