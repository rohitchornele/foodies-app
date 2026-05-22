import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'

import HomeStack from '../stacks/HomeStack'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import SearchScreen from '../../screens/search/SearchScreen'
import OrdersScreen from '../../screens/common/OrdersScreen'
import ProfileScreen from '../../screens/profile/ProfileScreen'



const Tab = createBottomTabNavigator()

const BottomTabNavigator = () => {

    // dummy cart count
    const cartItems = [1, 2]

    return (
        <Tab.Navigator
            initialRouteName='HomeTab'
            screenOptions={({ route }) => ({
                headerShown: false,

                tabBarActiveTintColor: '#ff6b00',
                tabBarInactiveTintColor: '#666',

                tabBarStyle: {
                    height: 65,
                    paddingBottom: 8,
                    paddingTop: 8,
                },

                tabBarIcon: ({ focused, color, size }) => {

                    let iconName: any

                    if (route.name === 'HomeTab') {
                        iconName = focused
                            ? 'home'
                            : 'home-outline'
                    }

                    else if (route.name === 'Search') {
                        iconName = focused
                            ? 'search'
                            : 'search-outline'
                    }

                    else if (route.name === 'Orders') {
                        iconName = focused
                            ? 'receipt'
                            : 'receipt-outline'
                    }

                    else if (route.name === 'Profile') {
                        iconName = focused
                            ? 'person'
                            : 'person-outline'
                    }

                    return (
                        <Ionicons
                            name={iconName}
                            size={size}
                            color={color}
                        />
                    )
                }
            })}
        >

            <Tab.Screen
                name='HomeTab'
                component={HomeStack}
                options={{
                    title: 'Home',
                }}
            />

            <Tab.Screen
                name='Search'
                component={SearchScreen}
            />

            <Tab.Screen
                name='Orders'
                component={OrdersScreen}
                options={{
                    tabBarBadge:
                        cartItems.length > 0
                            ? cartItems.length
                            : undefined
                }}
            />

            <Tab.Screen
                name='Profile'
                component={ProfileScreen}
            />

        </Tab.Navigator>
    )
}

export default BottomTabNavigator