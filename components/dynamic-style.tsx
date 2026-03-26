import { View, Button, StyleSheet } from "react-native"
import Animated, { useSharedValue, useAnimatedStyle } from "react-native-reanimated"

export const DynamicStyle = () => {
    const width = useSharedValue(100)

    const animatedStyles = useAnimatedStyle(() => ({
        width: width.value 
    }))

    const handlePress = () => {
        width.value = width.value + 10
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
        gap: 10
    },
    square: {
        width: 100,
        height: 100,
        backgroundColor: '#00F'
    }
})