import React from 'react'
import { StyleSheet, useWindowDimensions, View } from 'react-native'
import Colors from '../../constants/colors'

interface CardProps {
	children: React.ReactNode
}

const Card = ({ children }: CardProps) => {
	const { width: windowWidth } = useWindowDimensions()

	return (
		<View style={[styles.card, { marginTop: windowWidth < 380 ? 18 : 36 }]}>
			{children}
		</View>
	)
}

export default Card

const styles = StyleSheet.create({
	card: {
		justifyContent: 'center',
		alignItems: 'center',
		marginHorizontal: 24,
		padding: 16,
		backgroundColor: Colors.primary800,
		borderRadius: 8,
		elevation: 4,
		shadowColor: 'black',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowRadius: 6,
		shadowOpacity: 0.25,
	},
})
