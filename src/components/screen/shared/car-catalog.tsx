import { FlatList, StyleSheet, Text, View } from "react-native"
import {carModels} from "../../../data/car-models"
import CarDetailsCard from "./car-details-card"
import { layoutTheme } from "../../../../constants/theme"
import { useState } from "react"
import { CarModel } from "@/types/car-model.types"

export default function CarCatalog() {

    const [reflesh, setReflesh] = useState(false);

    const shuffleCarModels = (array: CarModel[]) => {
      const shuffled = [...array].sort(() => Math.random() - 0.5);
      return shuffled;
    };
    
    const [cars, setCars] = useState(() => shuffleCarModels(carModels));
    
    const onReflesh = () => {
      setReflesh(true);
      setCars(shuffleCarModels(carModels));
      setTimeout(() => {
        setReflesh(false);
      }, 1000);
    };

    return (
        <View style={styles.carListContainer}>
            <Text style={styles.carListTitle}>Cars Available Near You</Text>

            <FlatList 
                data={cars}
                renderItem={({ item }) => <CarDetailsCard car={item}/>}
                keyExtractor={(item) => item.id}
                refreshing={reflesh}
                onRefresh={onReflesh}
                contentContainerStyle={styles.carListContentContainer}
                numColumns={2}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    carListContainer: {
        paddingHorizontal: 16,
        paddingVertical: 8,

    },
    carListContentContainer: {
        gap: 8,
    },
    carListTitle: {
        fontFamily: layoutTheme.fonts.hind.regular,
        fontSize: 24,
        color: "#000",
        marginVertical: 16,
        marginLeft: 8,
    },
})