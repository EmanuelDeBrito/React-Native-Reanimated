import { View, Button, StyleSheet } from "react-native"
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing } from "react-native-reanimated"

export const TimingAnimation = () => {
    const offSetX = useSharedValue(0)

    const animatedStyles = useAnimatedStyle(() => ({
        transform: [{ 
            translateX: withTiming(
                offSetX.value, 
                { duration: 1000, easing: Easing.bounce }
            ) 
        }],
    }))
    
    const handlePress = () => {
        offSetX.value = offSetX.value + 30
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