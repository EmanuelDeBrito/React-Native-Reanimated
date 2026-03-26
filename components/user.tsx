import { Text, StyleSheet } from "react-native"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"

type Props = {
    userName: string
}

export const User = ({ userName }: Props) => {
    return(
        <Animated.View
            style={styles.container}
            entering={FadeIn}
            exiting={FadeOut}
        >
            <Text style={styles.userNameText}>{userName}</Text>
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    container:{
        width: '100%',
        padding: 20,
        marginTop: 15,
        backgroundColor: 'green',
        borderRadius: 10
    },
    userNameText:{
        color: '#FFF',
        fontSize: 18,
        fontWeight: '600'
    }
})