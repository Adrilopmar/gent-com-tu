import { Recipe } from "@/src/lib/types/recipes/recipe";
import { getRecipes } from "@/src/services/recipes";
import { useEffect, useState } from 'react';
import { FlatList, Image, Text, View } from 'react-native';
import { styles } from "./index.styles";

export default function HomeScreen(){

    const [ recipes, setRecipes ] = useState<Recipe[]>([]);

    const getAllRecipes = async () => {
        try{
            const data = await getRecipes();
            setRecipes( data )
        }catch(err){
            console.error(err);
        }
    }

    useEffect( ()=>{
        getAllRecipes();
    },[])

    return(
        <FlatList 
            data={ recipes }
            keyExtractor={ ( item ) => item.id }
            renderItem={ ({ item }) =>(
                <View style={ styles.card }>
                    <Image 
                        source={{ uri: item.imageUrl }} 
                        style={ styles.cardImage }
                        resizeMode="cover" 
                    />
                    <View style={ styles.contentCard }>
                        <Text style={ styles.cardTitle }>{ item.name }</Text>
                    </View>
                </View>
            ) }
            />
    )
}