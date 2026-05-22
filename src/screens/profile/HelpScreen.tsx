import {
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
}
from 'react-native'

import React from 'react'

import {
    Ionicons
}
from '@expo/vector-icons'

const HelpScreen = () => {

    const handleCall = () => {

        Linking.openURL("tel:+911234567890")
    }

    const handleEmail = () => {

        Linking.openURL(
            "mailto:support@foodapp.com"
        )
    }

    return (

        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            <Text style={styles.heading}>
                Help & Support
            </Text>

            {/* FAQ Section */}

            <View style={styles.card}>

                <Text style={styles.question}>
                    How can I track my order?
                </Text>

                <Text style={styles.answer}>
                    You can track your order
                    from the Orders section
                    in the app.
                </Text>

            </View>

            <View style={styles.card}>

                <Text style={styles.question}>
                    How can I cancel my order?
                </Text>

                <Text style={styles.answer}>
                    Orders can be cancelled
                    before restaurant preparation starts.
                </Text>

            </View>

            <View style={styles.card}>

                <Text style={styles.question}>
                    How do I contact support?
                </Text>

                <Text style={styles.answer}>
                    You can contact us through
                    phone or email provided below.
                </Text>

            </View>

            {/* Contact Buttons */}

            <TouchableOpacity
                style={styles.contactButton}

                onPress={handleCall}
            >

                <Ionicons
                    name='call-outline'
                    size={24}
                    color="#fff"
                />

                <Text style={styles.contactButtonText}>
                    Call Support
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.contactButton}

                onPress={handleEmail}
            >

                <Ionicons
                    name='mail-outline'
                    size={24}
                    color="#fff"
                />

                <Text style={styles.contactButtonText}>
                    Email Support
                </Text>

            </TouchableOpacity>

        </ScrollView>
    )
}

export default HelpScreen

const styles = StyleSheet.create({

    container: {
        flex: 1,

        backgroundColor: '#f5f5f5',

        padding: 20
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

        padding: 20,

        marginBottom: 20,

        elevation: 3
    },

    question: {

        fontSize: 20,

        fontWeight: 'bold',

        marginBottom: 10,

        color: '#222'
    },

    answer: {

        fontSize: 16,

        lineHeight: 24,

        color: '#666'
    },

    contactButton: {

        backgroundColor: '#ff6b00',

        flexDirection: 'row',

        justifyContent: 'center',

        alignItems: 'center',

        padding: 18,

        borderRadius: 15,

        marginBottom: 20
    },

    contactButtonText: {

        fontSize: 18,

        color: '#fff',

        fontWeight: 'bold',

        marginLeft: 10
    }

})