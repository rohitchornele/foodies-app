import React, {
    createContext,
    useState
} from 'react'

interface AuthContextType {

    isAuthenticated: boolean

    userName: string

    login: (name: string) => void

    logout: () => void
}

export const AuthContext =
    createContext<AuthContextType>({
        isAuthenticated: false,

        userName: "",

        login: () => { },

        logout: () => { }
    })

const AuthProvider = ({ children }: any) => {

    const [isAuthenticated, setIsAuthenticated]
        = useState(false)

    const [userName, setUserName]
        = useState("Guest")

    const login = (name: string) => {

        setUserName(name)

        setIsAuthenticated(true)
    }

    const logout = () => {

        setUserName("Guest")

        setIsAuthenticated(false)
    }

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,

                userName,

                login,

                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider