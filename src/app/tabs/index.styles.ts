import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    card: {
        margin: 10,
        marginBottom: 12,
        backgroundColor: '#fff',
        borderRadius: 10,
        elevation: 2,
    },
    cardImage: {
        width: '100%',
        height: 250,
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10
    },
    contentCard: {
        padding:12
    },
    cardTitle: {
        fontSize:24,
        fontWeight: 'bold',
        // marginTop:10,
    }
})