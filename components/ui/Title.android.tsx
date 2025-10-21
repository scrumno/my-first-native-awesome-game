import React from 'react'

import { StyleSheet, Text } from 'react-native'

interface TitleProps {
	children: React.ReactNode
}

const Title = ({ children }: TitleProps) => {
	return <Text style={styles.title}>{children}</Text>
}

export default Title

const styles = StyleSheet.create({
	title: {
		fontFamily: 'open-sans-bold',
		fontSize: 18,
		color: 'white',
		textAlign: 'center',
		borderWidth: 2,
		borderColor: 'white',
		padding: 12,
		maxWidth: '80%',
		width: 300,
	},
})
