import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native'

import React from 'react'

interface RestaurantCardProps {

    item: {
        id: number

        name: string

        price: number

        rating: number

        image: string
    }

    onPress: () => void
}

const RestaurantCard = ({
    item,
    onPress
}: RestaurantCardProps) => {

    return (

        <TouchableOpacity
            style={styles.card}

            activeOpacity={0.8}

            onPress={onPress}
        >

            <Image
                source={{
                    uri: item.image
                }}

                style={styles.image}
            />

            <View style={styles.contentContainer}>

                <Text style={styles.restaurantName}>
                    {item.name}
                </Text>

                <View style={styles.row}>

                    <Text style={styles.price}>
                        ₹ {item.price}
                    </Text>

                    <Text style={styles.rating}>
                        ⭐ {item.rating}
                    </Text>

                </View>

            </View>

        </TouchableOpacity>
    )
}

export default RestaurantCard

const styles = StyleSheet.create({

    card: {

        backgroundColor: '#fff',

        borderRadius: 15,

        marginBottom: 20,

        overflow: 'hidden',

        elevation: 5
    },

    image: {
        width: '100%',

        height: 200
    },

    contentContainer: {
        padding: 15
    },

    restaurantName: {
        fontSize: 22,

        fontWeight: 'bold',

        marginBottom: 10,

        color: '#222'
    },

    row: {

        flexDirection: 'row',

        justifyContent: 'space-between',

        alignItems: 'center'
    },

    price: {

        fontSize: 18,

        fontWeight: '600',

        color: '#ff6b00'
    },

    rating: {

        fontSize: 16,

        color: '#666'
    }

})