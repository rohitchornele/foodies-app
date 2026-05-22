import {
    Image,
    StyleSheet,
    Text,
    View
} from 'react-native'

import React from 'react'

import {
    useNavigation,
    useRoute
}
from '@react-navigation/native'

import { Button }
from '@react-navigation/elements'

const CartScreen = () => {

    const navigation = useNavigation<any>()

    const route = useRoute<any>()

    const {
        restaurantName,
        price,
        image
    } = route.params || {}

    const deliveryFee = 40

    const totalAmount =
        (price || 0) + deliveryFee

    return (
        <View style={styles.container}>

            <Text style={styles.heading}>
                Cart
            </Text>

            <View style={styles.card}>

                <Image
                    source={{
                        uri: image
                    }}

                    style={styles.image}
                />

                <View style={styles.contentContainer}>

                    <Text style={styles.restaurantName}>
                        {restaurantName}
                    </Text>

                    <Text style={styles.price}>
                        Food Price : ₹ {price}
                    </Text>

                    <Text style={styles.deliveryFee}>
                        Delivery Fee : ₹ {deliveryFee}
                    </Text>

                    <Text style={styles.total}>
                        Total : ₹ {totalAmount}
                    </Text>

                </View>

            </View>

            <Button
                onPress={() =>
                    navigation.navigate("Orders")
                }
            >
                Proceed To Checkout
            </Button>

            <View style={{ height: 15 }} />

            <Button
                onPress={() =>
                    navigation.goBack()
                }
            >
                Continue Shopping
            </Button>

        </View>
    )
}

export default CartScreen

const styles = StyleSheet.create({

    container: {
        flex: 1,

        padding: 20,

        backgroundColor: '#f5f5f5'
    },

    heading: {
        fontSize: 32,

        fontWeight: 'bold',

        marginBottom: 25,

        color: '#222'
    },

    card: {

        backgroundColor: '#fff',

        borderRadius: 15,

        overflow: 'hidden',

        marginBottom: 30,

        elevation: 5
    },

    image: {
        width: '100%',

        height: 220
    },

    contentContainer: {
        padding: 20
    },

    restaurantName: {
        fontSize: 24,

        fontWeight: 'bold',

        marginBottom: 15,

        color: '#222'
    },

    price: {
        fontSize: 18,

        marginBottom: 8,

        color: '#555'
    },

    deliveryFee: {
        fontSize: 18,

        marginBottom: 8,

        color: '#555'
    },

    total: {
        fontSize: 22,

        fontWeight: 'bold',

        color: '#ff6b00',

        marginTop: 10
    }

})