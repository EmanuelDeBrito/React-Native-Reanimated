import { View, Button, StyleSheet } from "react-native"
import Animated, { useSharedValue } from "react-native-reanimated"

export const FirstAnimation = () => {
    const width = useSharedValue(100)

    const handlePress = () => {
        width.value = width.value + 20
    }

    return(
        <View style={styles.container}>
            <Animated.View
                style={{
                    width,
                    height: 100,
                    backgroundColor: '#F00'
                }}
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
    }
})