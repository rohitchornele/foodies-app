import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

import React from "react";

import { useNavigation, useRoute } from "@react-navigation/native";

import { Button } from "@react-navigation/elements";

const DetailScreen = () => {
	const navigation = useNavigation<any>();

	const route = useRoute<any>();

	const { restaurantName, price, image, rating } = route.params;

	return (
		<ScrollView
			style={styles.container}
			showsVerticalScrollIndicator={false}
		>
			<Image
				source={{
					uri: image,
				}}
				style={styles.image}
			/>

			<View style={styles.contentContainer}>
				<Text style={styles.restaurantName}>{restaurantName}</Text>

				<Text style={styles.price}>₹ {price}</Text>

				<Text style={styles.rating}>⭐ {rating}</Text>

				<Text style={styles.description}>
					Enjoy delicious food from
					{` ${restaurantName} `}
					with fast delivery and amazing taste.
				</Text>

				<Button
					onPress={() =>
						navigation.navigate("Cart", {
							restaurantName,
							price,
							image,
						})
					}
				>
					Add To Cart
				</Button>
				<Button
					onPress={() =>
						navigation.replace("Cart", {
							restaurantName,
							price,
							image,
						})
					}
				>
					Buy Now
				</Button>

				<View style={{ height: 15 }} />

				<Button onPress={() => navigation.goBack()}>Go Back</Button>
			</View>
		</ScrollView>
	);
};

export default DetailScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#fff",
	},

	image: {
		width: "100%",
		height: 300,
	},

	contentContainer: {
		padding: 20,
	},

	restaurantName: {
		fontSize: 30,
		fontWeight: "bold",

		marginBottom: 10,

		color: "#222",
	},

	price: {
		fontSize: 24,

		fontWeight: "600",

		color: "#ff6b00",

		marginBottom: 10,
	},

	rating: {
		fontSize: 18,

		color: "#666",

		marginBottom: 20,
	},

	description: {
		fontSize: 16,

		lineHeight: 24,

		color: "#555",

		marginBottom: 30,
	},
});
