import {
    DrawerContentScrollView,
    DrawerItem
}
from '@react-navigation/drawer'

import {
    Image,
    StyleSheet,
    Text,
    View
}
from 'react-native'

import React,
{
    useContext
}
from 'react'

import {
    Ionicons
}
from '@expo/vector-icons'

import {
    AuthContext
}
from '../../context/AuthContext'
import { SafeAreaView } from 'react-native-safe-area-context'

const CustomDrawerContent = (props: any) => {

    const {
        userName,
        logout
    } = useContext(AuthContext)

    return (

        <DrawerContentScrollView
            {...props}
        >

            {/* Header */}

            <SafeAreaView style={styles.header}>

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

            </SafeAreaView>

            {/* Drawer Items */}

            <DrawerItem

                label="Home"

                onPress={() =>
                    props.navigation.navigate("MainTabs")
                }

                icon={({ color, size }) => (
                    <Ionicons
                        name='home-outline'
                        size={size}
                        color={color}
                    />
                )}
            />

            <DrawerItem

                label="My Orders"

                onPress={() =>
                    props.navigation.navigate("MyOrders")
                }

                icon={({ color, size }) => (
                    <Ionicons
                        name='receipt-outline'
                        size={size}
                        color={color}
                    />
                )}
            />

            <DrawerItem

                label="Settings"

                onPress={() =>
                    props.navigation.navigate("Settings")
                }

                icon={({ color, size }) => (
                    <Ionicons
                        name='settings-outline'
                        size={size}
                        color={color}
                    />
                )}
            />

            <DrawerItem

                label="Help"

                onPress={() =>
                    props.navigation.navigate("Help")
                }

                icon={({ color, size }) => (
                    <Ionicons
                        name='help-circle-outline'
                        size={size}
                        color={color}
                    />
                )}
            />

            <DrawerItem

                label="Logout"

                onPress={logout}

                icon={({ color, size }) => (
                    <Ionicons
                        name='log-out-outline'
                        size={size}
                        color={color}
                    />
                )}
            />

        </DrawerContentScrollView>
    )
}

export default CustomDrawerContent

const styles = StyleSheet.create({

    header: {

        padding: 20,

        backgroundColor: '#ff6b00',

        marginBottom: 10
    },

    avatar: {

        width: 80,
        height: 80,

        borderRadius: 40,

        marginBottom: 15
    },

    userName: {

        fontSize: 22,

        fontWeight: 'bold',

        color: '#fff'
    },

    email: {

        fontSize: 14,

        color: '#fff',

        marginTop: 5
    }

})