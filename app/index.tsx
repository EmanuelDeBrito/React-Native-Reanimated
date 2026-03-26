import { SafeAreaView, StyleSheet } from "react-native"
import { FirstAnimation } from "../components/first-animation"

const Screen = () => {
    return(
        <SafeAreaView style={styles.container}>
            <FirstAnimation />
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