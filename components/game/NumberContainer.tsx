import React from 'react'

import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'

import Colors from '../../constants/colors'

interface NumberContainerProps {
	children: React.ReactNode
}

const NumberContainer = ({ children }: NumberContainerProps) => {
	const { width: deviceWidth } = useWindowDimensions()

	return (
		<View
			style={[
				styles.contanier,
				{
					padding: deviceWidth < 380 ? 12 : 24,
					margin: deviceWidth < 380 ? 12 : 24,
				},
			]}
		>
			<Text
				style={[styles.numberText, { fontSize: deviceWidth < 380 ? 28 : 36 }]}
			>
				{children}
			</Text>
		</View>
	)
}

export default NumberContainer

const styles = StyleSheet.create({
	contanier: {
		borderWidth: 4,
		borderColor: Colors.accent500,
		borderRadius: 8,
		alignItems: 'center',
		justifyContent: 'center',
	},
	numberText: {
		color: Colors.accent500,
		fontWeight: 'bold',
	},
})
