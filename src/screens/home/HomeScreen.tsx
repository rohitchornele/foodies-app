import {
    FlatList,
    StyleSheet,
    View
} from 'react-native'

import React from 'react'

import { useNavigation }
from '@react-navigation/native'


import { restaurants }
from '../../data/restaurants'
import RestaurantCard from '../../components/restaurants/RestaurantCard'

const HomeScreen = () => {

    const navigation = useNavigation<any>()

    return (
        <View style={styles.container}>

            <FlatList

                data={restaurants}

                keyExtractor={(item) =>
                    item.id.toString()
                }

                renderItem={({ item }) => (

                    <RestaurantCard

                        item={item}

                        onPress={() =>
                            navigation.navigate(
                                "Details",
                                {
                                    restaurantName: item.name,

                                    price: item.price,

                                    image: item.image,

                                    rating: item.rating
                                }
                            )
                        }
                    />

                )}

                contentContainerStyle={{
                    padding: 15
                }}

                showsVerticalScrollIndicator={false}
            />

        </View>
    )
}

export default HomeScreen

const styles = StyleSheet.create({

    container: {
        flex: 1,

        backgroundColor: '#f5f5f5'
    }

})