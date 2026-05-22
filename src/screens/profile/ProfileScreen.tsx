import {
    Image,
    StyleSheet,
    Text,
    View
} from 'react-native'

import React,
{
    useContext
} from 'react'

import { Button }
from '@react-navigation/elements'

import {
    useNavigation
}
from '@react-navigation/native'

import {
    Ionicons
}
from '@expo/vector-icons'

import {
    AuthContext
}
from '../../context/AuthContext'

const ProfileScreen = () => {

    const navigation = useNavigation<any>()

    const {
        userName,
        logout
    } = useContext(AuthContext)

    return (

        <View style={styles.container}>

            {/* Profile Header */}

            <View style={styles.profileCard}>

                <Image

                    source={{
                        uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    }}

                    style={styles.avatar}
                />

                <Text style={styles.userName}>
                    {userName}
                </Text>

                <Text style={styles.email}>
                    foodapp@gmail.com
                </Text>

            </View>

            {/* Menu Section */}

            <View style={styles.menuContainer}>

                <View style={styles.menuItem}>

                    <Ionicons
                        name='receipt-outline'
                        size={24}
                        color="#ff6b00"
                    />

                    <Text style={styles.menuText}>
                        My Orders
                    </Text>

                </View>

                <View style={styles.menuItem}>

                    <Ionicons
                        name='location-outline'
                        size={24}
                        color="#ff6b00"
                    />

                    <Text style={styles.menuText}>
                        Saved Addresses
                    </Text>

                </View>

                <View style={styles.menuItem}>

                    <Ionicons
                        name='card-outline'
                        size={24}
                        color="#ff6b00"
                    />

                    <Text style={styles.menuText}>
                        Payment Methods
                    </Text>

                </View>

                <View style={styles.menuItem}>

                    <Ionicons
                        name='settings-outline'
                        size={24}
                        color="#ff6b00"
                    />

                    <Text style={styles.menuText}>
                        Settings
                    </Text>

                </View>

            </View>

            {/* Buttons */}

            <View style={styles.buttonContainer}>

                <Button
                    onPress={() =>
                        navigation.openDrawer()
                    }
                >
                    Open Drawer
                </Button>

                <View style={{ height: 15 }} />

                <Button
                    onPress={logout}
                >
                    Logout
                </Button>

            </View>

        </View>
    )
}

export default ProfileScreen

const styles = StyleSheet.create({

    container: {
        flex: 1,

        backgroundColor: '#f5f5f5'
    },

    profileCard: {

        backgroundColor: '#ff6b00',

        paddingVertical: 40,

        alignItems: 'center',

        borderBottomLeftRadius: 30,

        borderBottomRightRadius: 30
    },

    avatar: {

        width: 120,
        height: 120,

        borderRadius: 60,

        marginBottom: 15,

        borderWidth: 4,

        borderColor: '#fff'
    },

    userName: {

        fontSize: 28,

        fontWeight: 'bold',

        color: '#fff',

        marginBottom: 5
    },

    email: {

        fontSize: 16,

        color: '#fff'
    },

    menuContainer: {

        marginTop: 30,

        paddingHorizontal: 20
    },

    menuItem: {

        backgroundColor: '#fff',

        flexDirection: 'row',

        alignItems: 'center',

        padding: 18,

        borderRadius: 15,

        marginBottom: 15,

        elevation: 3
    },

    menuText: {

        fontSize: 18,

        marginLeft: 15,

        color: '#222',

        fontWeight: '500'
    },

    buttonContainer: {

        marginTop: 20,

        paddingHorizontal: 20
    }

})