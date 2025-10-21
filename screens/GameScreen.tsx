import { useEffect, useState } from 'react'

import {
	Alert,
	FlatList,
	StyleSheet,
	useWindowDimensions,
	View,
} from 'react-native'

import { Ionicons } from '@expo/vector-icons'

import GuessLogItem from '../components/game/GuessLogItem'
import NumberContainer from '../components/game/NumberContainer'
import Card from '../components/ui/Card'
import InstructionText from '../components/ui/InstructionText'
import PrimaryButton from '../components/ui/PrimaryButton'
import Title from '../components/ui/Title'

function generateRandomBetween(
	min: number,
	max: number,
	exclude: number
): number {
	const randomNumber = Math.floor(Math.random() * (max - min)) + min

	if (randomNumber === exclude) {
		return generateRandomBetween(min, max, exclude)
	} else {
		return randomNumber
	}
}

let maxBoundary = 100
let minBoundary = 1

interface GameScreenProps {
	userNumber: number
	onGameOver: (numberOfRounds: number) => void
}

function GameScreen({ userNumber, onGameOver }: Readonly<GameScreenProps>) {
	const initialGuess = generateRandomBetween(1, 100, userNumber)
	const [currentGuess, setCurrentGuess] = useState<number>(initialGuess)
	const [guessRounds, setGuessRounds] = useState<number[]>([])
	const { width: windowWidth } = useWindowDimensions()

	useEffect(() => {
		if (currentGuess === userNumber) {
			onGameOver(guessRounds.length)
		}
	}, [currentGuess, userNumber, onGameOver, guessRounds.length])

	useEffect(() => {
		minBoundary = 1
		maxBoundary = 100
	}, [])

	function nextGuessHandler(direction: 'lower' | 'greater') {
		// direction => 'lower', 'greater'
		if (
			(direction === 'lower' && currentGuess < userNumber) ||
			(direction === 'greater' && currentGuess > userNumber)
		) {
			Alert.alert("Don't lie!", 'You know that this is wrong...', [
				{ text: 'Sorry!', style: 'cancel' },
			])
			return
		}

		if (direction === 'lower') {
			maxBoundary = currentGuess
		} else {
			minBoundary = currentGuess + 1
		}

		console.log(minBoundary, maxBoundary)
		const newRandomNumber = generateRandomBetween(
			minBoundary,
			maxBoundary,
			currentGuess
		)
		setCurrentGuess(newRandomNumber)
		setGuessRounds(prevGuessRounds => [newRandomNumber, ...prevGuessRounds])
	}

	let content = (
		<>
			<NumberContainer>{currentGuess}</NumberContainer>
			<Card>
				<InstructionText style={styles.instructionText}>
					Higher or lower?
				</InstructionText>
				<View style={styles.buttonsContainer}>
					<View style={styles.buttonContainer}>
						<PrimaryButton onPress={() => nextGuessHandler('lower')}>
							<Ionicons name='remove' size={24} color='white' />
						</PrimaryButton>
					</View>
					<View style={styles.buttonContainer}>
						<PrimaryButton onPress={() => nextGuessHandler('greater')}>
							<Ionicons name='add' size={24} color='white' />
						</PrimaryButton>
					</View>
				</View>
			</Card>
		</>
	)

	if (windowWidth > 500) {
		content = (
			<View style={styles.buttonContainerWide}>
				<View style={styles.buttonContainer}>
					<PrimaryButton onPress={() => nextGuessHandler('lower')}>
						<Ionicons name='remove' size={24} color='white' />
					</PrimaryButton>
				</View>
				<NumberContainer>{currentGuess}</NumberContainer>
				<View style={styles.buttonContainer}>
					<PrimaryButton onPress={() => nextGuessHandler('greater')}>
						<Ionicons name='add' size={24} color='white' />
					</PrimaryButton>
				</View>
			</View>
		)
	}

	return (
		<View style={styles.screen}>
			<Title>{`Opponent's Guess`}</Title>
			{content}
			<View style={styles.listContainer}>
				<FlatList
					data={guessRounds}
					renderItem={itemData => (
						<GuessLogItem roundNumber={itemData.index} guess={itemData.item} />
					)}
					keyExtractor={item => item.toString()}
				/>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		padding: 24,
		alignItems: 'center',
	},
	buttonsContainer: {
		flexDirection: 'row',
	},
	buttonContainer: {
		flex: 1,
	},
	buttonContainerWide: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	instructionText: {
		marginBottom: 12,
	},
	listContainer: {
		flex: 1,
		padding: 16,
	},
})

export default GameScreen
