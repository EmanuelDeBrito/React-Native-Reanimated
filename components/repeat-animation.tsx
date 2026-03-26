import { View, Button, StyleSheet } from "react-native"
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat } from "react-native-reanimated"

/*
    Estrutura do withReapeat
    1 parâmetro - Animação
    2 parâmetro - Quantas repetições (-1 é equivalente a infinitas repetições)
    3 parâmetro - Booleano que define se o objeto pode ir e voltar ou sempre começar da posição inicial
*/

export const RepeatAnimation = () => {
    const offSetX = useSharedValue(0)

    const animatedStyles = useAnimatedStyle(() => ({
        transform: [{ 
            translateX: withRepeat(
                withTiming(offSetX.value),
                -1,
                true
            )
        }],
    }))
    
    const handlePress = () => {
        offSetX.value = offSetX.value + 50
    }

    return(
        <View style={styles.container}>
            <Animated.View 
                style={[styles.square, animatedStyles]}
            />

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
    square: {
        width: 100,
        height: 100,
        backgroundColor: '#0FF',
        borderRadius: 10
    }
})