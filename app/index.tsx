import { useState } from 'react'

import { ImageBackground, StyleSheet } from 'react-native'

import AppLoading from 'expo-app-loading'
import { useFonts } from 'expo-font'
import { LinearGradient } from 'expo-linear-gradient'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaView } from 'react-native-safe-area-context'

import Colors from '../constants/colors'
import GameOverScreen from '../screens/GameOverScreen'
import GameScreen from '../screens/GameScreen'
import StartGameScreen from '../screens/StartGameScreen'

export default function Index() {
	const [userNumber, setUserNumber] = useState<number | null>()
	const [gameIsOver, setGameIsOver] = useState<boolean>(true)
	const [guessRounds, setGuessRounds] = useState<number[]>([])

	const [fontsLoaded] = useFonts({
		'open-sans': require('../assets/fonts/OpenSans-Regular.ttf'),
		'open-sans-bold': require('../assets/fonts/OpenSans-Bold.ttf'),
	})

	if (!fontsLoaded) {
		return <AppLoading />
	}

	function pickedNumberHandler(pickerNumber: number) {
		setUserNumber(pickerNumber)
		setGameIsOver(false)
	}

	function gameOverHandler(numberOfRounds: number) {
		setGameIsOver(true)
		setGuessRounds(prev => [...prev, numberOfRounds])
	}

	function startNewGameHandler() {
		setUserNumber(null)
		setGameIsOver(true)
		setGuessRounds([])
	}

	let screen = <StartGameScreen onPickNumber={pickedNumberHandler} />

	if (userNumber) {
		screen = <GameScreen userNumber={userNumber} onGameOver={gameOverHandler} />
	}

	if (gameIsOver && userNumber) {
		screen = (
			<GameOverScreen
				userNumber={userNumber}
				onStartNewGame={startNewGameHandler}
				roundsNumber={guessRounds.length}
			/>
		)
	}

	return (
		<>
			<StatusBar style='light' />
			<LinearGradient
				colors={[Colors.primary500, Colors.accent500]}
				style={styles.rootScreen}
			>
				<ImageBackground
					source={require('../assets/images/background.jpg')}
					resizeMode='cover'
					style={styles.rootScreen}
					imageStyle={styles.backgroundImage}
				>
					<SafeAreaView style={styles.rootScreen}>{screen}</SafeAreaView>
				</ImageBackground>
			</LinearGradient>
		</>
	)
}

const styles = StyleSheet.create({
	rootScreen: {
		flex: 1,
	},
	backgroundImage: {
		opacity: 0.15,
	},
})
