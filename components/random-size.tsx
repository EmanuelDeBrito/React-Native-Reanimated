import { View, Button, StyleSheet } from "react-native"
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated"

export const RandomSize = () => {
    const squareSize = useSharedValue(100)

    // Juntando todo o processo de Animação aqui
    const animatedStyles = useAnimatedStyle(() => ({
        width: withSpring(squareSize.value, { duration: 1000 }),
        height: withSpring(squareSize.value, { duration: 1000 })
    }))
    
    const handlePress = () => {
        let randomSize = Math.floor(Math.random() * 250)

        if(randomSize < 30){
            randomSize = 30
        }

        squareSize.value = randomSize
    }

    return(
        <View style={styles.container}>
            <View style={styles.area}>
                <Animated.View 
                    style={[styles.square, animatedStyles]}
                />
            </View>

            <Button 
                title="Clique Aqui"
                onPress={handlePress}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        gap: 20
    },
    area: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 300,
        height: 300,
        backgroundColor: '#CCC',
        borderRadius: 10
    },
    square: {
        width: 100,
        height: 100,
        backgroundColor: '#FF0',
        borderRadius: 10
    }
})