import { Ingredient } from "./ingredient";

export type Recipe = {
    id: string;
    name: string;
    time: number;
    ingredients: Ingredient[];
    imageUrl?: string;
    description: string;
}