import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../../screens/home/HomeScreen";

// import HomeScreen from '../../screens/home/HomeScreen'
import DetailScreen from "../../screens/home/DetailScreen";
import CartScreen from "../../screens/common/CartScreen";
import { Ionicons } from "@expo/vector-icons";

const Stack = createNativeStackNavigator();

const HomeStack = () => {
	return (
		<Stack.Navigator
			screenOptions={{
				headerStyle: {
					backgroundColor: "#ff6b00",
				},

				headerTintColor: "#fff",

				animation: "slide_from_right",
			}}
		>
			<Stack.Screen
				name="Home"
				component={HomeScreen}
				options={({ navigation }) => ({
					title: "Foodies",

					headerStyle: {
						backgroundColor: "#ff6b00",
					},

					headerTintColor: "#fff",

					headerRight: () => (
						<Ionicons
							name="cart-outline"
							size={28}
							color="#fff"
							style={{
								marginRight: 15,
							}}
							onPress={() => navigation.navigate("Cart")}
						/>
					),
				})}
			/>

			<Stack.Screen
				name="Details"
				component={DetailScreen}
				options={{
					title: "Restaurant Details",
					headerBackTitle: "Back",
				}}
			/>

			<Stack.Screen
				name="Cart"
				component={CartScreen}
			/>
		</Stack.Navigator>
	);
};

export default HomeStack;
