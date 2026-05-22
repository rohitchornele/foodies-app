import {
    StyleSheet,
    Switch,
    Text,
    View
} from 'react-native'

import React,
{
    useState
}
from 'react'

import {
    Ionicons
}
from '@expo/vector-icons'

const SettingsScreen = () => {

    const [notificationsEnabled,
        setNotificationsEnabled]
        = useState(true)

    const [darkModeEnabled,
        setDarkModeEnabled]
        = useState(false)

    return (

        <View style={styles.container}>

            <Text style={styles.heading}>
                Settings
            </Text>

            {/* Notifications */}

            <View style={styles.settingCard}>

                <View style={styles.leftContainer}>

                    <Ionicons
                        name='notifications-outline'
                        size={24}
                        color="#ff6b00"
                    />

                    <Text style={styles.settingText}>
                        Push Notifications
                    </Text>

                </View>

                <Switch

                    value={notificationsEnabled}

                    onValueChange={
                        setNotificationsEnabled
                    }
                />

            </View>

            {/* Dark Mode */}

            <View style={styles.settingCard}>

                <View style={styles.leftContainer}>

                    <Ionicons
                        name='moon-outline'
                        size={24}
                        color="#ff6b00"
                    />

                    <Text style={styles.settingText}>
                        Dark Mode
                    </Text>

                </View>

                <Switch

                    value={darkModeEnabled}

                    onValueChange={
                        setDarkModeEnabled
                    }
                />

            </View>

            {/* Language */}

            <View style={styles.settingCard}>

                <View style={styles.leftContainer}>

                    <Ionicons
                        name='language-outline'
                        size={24}
                        color="#ff6b00"
                    />

                    <Text style={styles.settingText}>
                        Language
                    </Text>

                </View>

                <Text style={styles.valueText}>
                    English
                </Text>

            </View>

            {/* App Version */}

            <View style={styles.settingCard}>

                <View style={styles.leftContainer}>

                    <Ionicons
                        name='information-circle-outline'
                        size={24}
                        color="#ff6b00"
                    />

                    <Text style={styles.settingText}>
                        App Version
                    </Text>

                </View>

                <Text style={styles.valueText}>
                    v1.0.0
                </Text>

            </View>

        </View>
    )
}

export default SettingsScreen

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

    settingCard: {

        backgroundColor: '#fff',

        borderRadius: 15,

        padding: 18,

        marginBottom: 18,

        flexDirection: 'row',

        justifyContent: 'space-between',

        alignItems: 'center',

        elevation: 3
    },

    leftContainer: {

        flexDirection: 'row',

        alignItems: 'center'
    },

    settingText: {

        fontSize: 18,

        marginLeft: 15,

        color: '#222'
    },

    valueText: {

        fontSize: 16,

        color: '#666'
    }

})