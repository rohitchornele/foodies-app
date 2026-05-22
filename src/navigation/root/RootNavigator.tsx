import React, { useContext } from 'react'

import { NavigationContainer } from '@react-navigation/native'

import DrawerNavigator from '../drawer/DrawerNavigator'

import AuthStack from '../stacks/AuthStack'

import AuthProvider, { AuthContext } from '../../context/AuthContext'

const AppNavigator = () => {

    const { isAuthenticated }
        = useContext(AuthContext)

    return (
        <NavigationContainer>

            {
                isAuthenticated
                    ? <DrawerNavigator />
                    : <AuthStack />
            }

        </NavigationContainer>
    )
}

const RootNavigator = () => {
    return (
        <AuthProvider>
            <AppNavigator />
        </AuthProvider>
    )
}

export default RootNavigator