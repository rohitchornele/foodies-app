import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native'

import React,
{
    useMemo,
    useState
}
from 'react'

import {
    useNavigation
}
from '@react-navigation/native'


import {
    restaurants
}
from '../../data/restaurants'
import RestaurantCard from '../../components/restaurants/RestaurantCard'
import { SafeAreaView } from 'react-native-safe-area-context'

const SearchScreen = () => {

    const navigation = useNavigation<any>()

    const [searchText, setSearchText]
        = useState("")

    const filteredRestaurants = useMemo(() => {

        return restaurants.filter((item) =>

            item.name
                .toLowerCase()
                .includes(
                    searchText.toLowerCase()
                )
        )

    }, [searchText])

    return (

        <SafeAreaView style={styles.container}>

            {/* Search Input */}

            <TextInput

                placeholder='Search restaurants...'

                value={searchText}

                onChangeText={setSearchText}

                style={styles.searchInput}
            />

            {/* Restaurant List */}

            <FlatList

                data={filteredRestaurants}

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

                showsVerticalScrollIndicator={false}

                contentContainerStyle={{
                    paddingBottom: 20
                }}

                ListEmptyComponent={() => (

                    <View style={styles.emptyContainer}>

                        <Text style={styles.emptyText}>
                            No Restaurant Found
                        </Text>

                    </View>

                )}
            />

        </SafeAreaView>
    )
}

export default SearchScreen

const styles = StyleSheet.create({

    container: {
        flex: 1,

        backgroundColor: '#f5f5f5',

        padding: 15
    },

    searchInput: {

        backgroundColor: '#fff',

        borderRadius: 12,

        paddingHorizontal: 15,

        paddingVertical: 15,

        marginBottom: 20,

        fontSize: 16,

        elevation: 3
    },

    emptyContainer: {

        marginTop: 50,

        alignItems: 'center'
    },

    emptyText: {

        fontSize: 18,

        color: '#666'
    }

})