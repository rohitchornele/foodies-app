import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native'

import React,
{
    useContext,
    useState
} from 'react'

import { Button }
    from '@react-navigation/elements'

import {
    AuthContext
}
    from '../../context/AuthContext'

const LoginScreen = () => {

    const { login }
        = useContext(AuthContext)

    const [username, setUsername]
        = useState("")

    const [password, setPassword]
        = useState("")

    const handleLogin = () => {

        if (!username || !password) {

            Alert.alert(
                "Error",
                "Please enter username and password"
            )

            return
        }

        // fake validation
        if (username === password) {

            login(username)
        }

        else {

            Alert.alert(
                "Login Failed",
                "Username and password must be same"
            )
        }
    }

    const handleGuestLogin = () => {

        login("Guest")
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                Login
            </Text>

            <TextInput
                placeholder='Enter Username'
                value={username}
                onChangeText={setUsername}
                style={styles.input}
            />

            <TextInput
                placeholder='Enter Password'
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={styles.input}
            />

            <Button onPress={handleLogin}>
                Login
            </Button>

            <View style={{ height: 20 }} />

            <Button onPress={handleGuestLogin}>
                Continue as Guest
            </Button>

        </View>
    )
}

export default LoginScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center'
    },

    input: {
        borderWidth: 1,
        borderColor: '#ccc',

        borderRadius: 10,

        padding: 15,

        marginBottom: 15
    }
})