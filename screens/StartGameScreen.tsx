import { useState } from 'react'

import {
	Alert,
	KeyboardAvoidingView,
	ScrollView,
	StyleSheet,
	TextInput,
	useWindowDimensions,
	View,
} from 'react-native'

import Title from '../components/ui/Title'

import Card from '../components/ui/Card'
import InstructionText from '../components/ui/InstructionText'
import PrimaryButton from '../components/ui/PrimaryButton'
import Colors from '../constants/colors'

interface StartGameScreenProps {
	onPickNumber: (number: number) => void
}

function StartGameScreen({ onPickNumber }: Readonly<StartGameScreenProps>) {
	const [enteredNumber, setEnteredNumber] = useState<string>('')

	const { height: heightWindow } = useWindowDimensions()

	function numberInputHandler(enteredText: string) {
		setEnteredNumber(enteredText)
	}

	function resetInputHandler() {
		setEnteredNumber('')
	}

	function confirmInputHandler() {
		const chosenNumber = Number.parseInt(enteredNumber, 10)

		if (Number.isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
			Alert.alert(
				'Invalid number!',
				'Number has to be a number between 1 and 99.',
				[
					{
						text: 'Okay',
						style: 'default',
						onPress: resetInputHandler,
					},
				]
			)
			return
		}

		onPickNumber(chosenNumber)
	}

	const marginTopDistance = heightWindow < 380 ? 30 : 100

	return (
		<KeyboardAvoidingView style={styles.screen}>
			<ScrollView style={styles.screen}>
				<View
					style={[
						styles.rootContainer,
						{
							marginTop: marginTopDistance,
						},
					]}
				>
					<Title>Guess My Number</Title>
					<Card>
						<InstructionText style={styles.instructionText}>
							Enter a Number
						</InstructionText>
						<TextInput
							style={styles.numberInput}
							maxLength={2}
							keyboardType='number-pad'
							autoCapitalize='none'
							autoCorrect={false}
							onChangeText={numberInputHandler}
							value={enteredNumber}
						/>
						<View style={styles.buttonsContainer}>
							<View style={styles.buttonContainer}>
								<PrimaryButton onPress={resetInputHandler}>Reset</PrimaryButton>
							</View>
							<View style={styles.buttonContainer}>
								<PrimaryButton onPress={confirmInputHandler}>
									Confirm
								</PrimaryButton>
							</View>
						</View>
					</Card>
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	)
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
	},
	rootContainer: {
		flex: 1,
		marginTop: 100,
		alignItems: 'center',
	},
	numberInput: {
		fontFamily: 'open-sans-bold',
		height: 50,
		width: 50,
		fontSize: 32,
		borderBottomColor: Colors.accent500,
		borderBottomWidth: 2,
		color: Colors.accent500,
		marginVertical: 8,
		textAlign: 'center',
	},
	buttonsContainer: {
		flexDirection: 'row',
	},
	buttonContainer: {
		flex: 1,
	},
	instructionText: {
		marginBottom: 12,
	},
})

export default StartGameScreen
