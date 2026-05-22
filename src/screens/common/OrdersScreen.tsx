import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    View
} from 'react-native'

import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const orders = [

    {
        id: 1,

        restaurantName: "Burger King",

        total: 290,

        status: "Delivered",

        image:
            "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
    },

    {
        id: 2,

        restaurantName: "Pizza Hut",

        total: 490,

        status: "On The Way",

        image:
            "https://images.unsplash.com/photo-1513104890138-7c749659a591"
    },

    {
        id: 3,

        restaurantName: "Dominos",

        total: 390,

        status: "Preparing",

        image:
            "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
    }

]

const OrdersScreen = () => {

    const renderOrderItem = ({ item }: any) => {

        return (

            <SafeAreaView style={styles.card}>

                <Image
                    source={{
                        uri: item.image
                    }}

                    style={styles.image}
                />

                <View style={styles.contentContainer}>

                    <Text style={styles.restaurantName}>
                        {item.restaurantName}
                    </Text>

                    <Text style={styles.total}>
                        Total : ₹ {item.total}
                    </Text>

                    <Text style={styles.status}>
                        Status : {item.status}
                    </Text>

                </View>

            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView style={styles.container}>

            <Text style={styles.heading}>
                My Orders
            </Text>

            <FlatList

                data={orders}

                keyExtractor={(item) =>
                    item.id.toString()
                }

                renderItem={renderOrderItem}

                showsVerticalScrollIndicator={false}
            />

        </SafeAreaView>
    )
}

export default OrdersScreen

const styles = StyleSheet.create({

    container: {
        flex: 1,

        padding: 15,

        backgroundColor: '#f5f5f5'
    },

    heading: {
        fontSize: 32,

        fontWeight: 'bold',

        marginBottom: 20,

        color: '#222'
    },

    card: {

        backgroundColor: '#fff',

        borderRadius: 15,

        overflow: 'hidden',

        marginBottom: 20,

        elevation: 5
    },

    image: {
        width: '100%',

        height: 180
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

    total: {
        fontSize: 18,

        marginBottom: 8,

        color: '#ff6b00'
    },

    status: {
        fontSize: 16,

        color: '#666'
    }

})