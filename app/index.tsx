import { SafeAreaView, StyleSheet } from "react-native"
import { FirstAnimation } from "../components/first-animation"
import { DynamicStyle } from "../components/dynamic-style"
import { AnimationMovimentation } from "../components/animation-movimentation"
import { RandomSize } from "../components/random-size"
import { TimingAnimation } from "../components/timing-animation"

const Screen = () => {
    return(
        <SafeAreaView style={styles.container}>
            <TimingAnimation />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})

export default Screen