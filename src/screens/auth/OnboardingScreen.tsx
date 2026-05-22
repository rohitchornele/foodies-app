import {
    Image,
    StyleSheet,
    Text,
    View
} from 'react-native'

import React from 'react'

import { Button }
from '@react-navigation/elements'

import { useNavigation }
from '@react-navigation/native'

const OnboardingScreen = () => {

    const navigation = useNavigation<any>()

    return (
        <View style={styles.container}>

            {/* Top Section */}

            <View style={styles.imageContainer}>

                <Image
                    source={{
                        uri: "https://cdn-icons-png.flaticon.com/512/5787/5787016.png"
                    }}

                    style={styles.image}
                />

            </View>

            {/* Bottom Section */}

            <View style={styles.contentContainer}>

                <Text style={styles.title}>
                    Discover Best Food
                </Text>

                <Text style={styles.description}>

                    Order delicious food from your
                    favourite restaurants near you.

                </Text>

                <Button
                    onPress={() => navigation.navigate("Login")}
                >
                    Get Started
                </Button>

            </View>

        </View>
    )
}

export default OnboardingScreen

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#fff'
    },

    imageContainer: {
        flex: 1,

        justifyContent: 'center',
        alignItems: 'center'
    },

    image: {
        width: 280,
        height: 280,

        resizeMode: 'contain'
    },

    contentContainer: {
        flex: 1,

        paddingHorizontal: 25,

        justifyContent: 'center'
    },

    title: {
        fontSize: 32,
        fontWeight: 'bold',

        textAlign: 'center',

        marginBottom: 15,

        color: '#222'
    },

    description: {
        fontSize: 16,

        textAlign: 'center',

        color: '#666',

        lineHeight: 24,

        marginBottom: 30
    }

})