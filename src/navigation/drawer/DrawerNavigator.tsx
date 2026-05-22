import React from "react";

import { createDrawerNavigator } from "@react-navigation/drawer";

import BottomTabNavigator from "../tabs/BottomTabNavigator";

import CustomDrawerContent from "./CustomDrawerContent";
import SettingsScreen from "../../screens/profile/SettingsScreen";
import HelpScreen from "../../screens/profile/HelpScreen";
import OrdersScreen from "../../screens/common/OrdersScreen";

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
	return (
		<Drawer.Navigator
			drawerContent={(props) => <CustomDrawerContent {...props} />}
			screenOptions={{
				headerStyle: {
					backgroundColor: "#ff6b00",
				},

				headerTintColor: "#fff",
			}}
		>
			<Drawer.Screen
				name="MainTabs"
				component={BottomTabNavigator}
				options={{
					title: "Foodies",

					headerShown: false,
				}}
			/>

			<Drawer.Screen
				name="MyOrders"
				component={OrdersScreen}
				options={{
					title: "My Orders",
				}}
			/>

			<Drawer.Screen
				name="Settings"
				component={SettingsScreen}
			/>

			<Drawer.Screen
				name="Help"
				component={HelpScreen}
			/>
		</Drawer.Navigator>
	);
};

export default DrawerNavigator;
