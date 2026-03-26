import { SafeAreaView, FlatList, Button, StyleSheet } from "react-native"
import { FirstAnimation } from "../components/first-animation"
import { DynamicStyle } from "../components/dynamic-style"
import { AnimationMovimentation } from "../components/animation-movimentation"
import { RandomSize } from "../components/random-size"
import { TimingAnimation } from "../components/timing-animation"
import { RepeatAnimation } from "../components/repeat-animation"
import { User } from "../components/user"
import { useState } from "react"
 
const Screen = () => {
    const [peopleList, setPeopleList] = useState<number[]>([1])

    const handleAddPeople = () => {
        setPeopleList([...peopleList, peopleList.length + 1])
    }

    return(
        <SafeAreaView style={styles.container}>
            <FlatList
                style={styles.list}
                data={peopleList}
                renderItem={({ item }) => (
                    <User userName={`Pessoa ${item}`} />
                )}
                keyExtractor={(item) => item.toString()}
            />

            <Button 
                title="Adicionar Pessoa"
                onPress={handleAddPeople}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: { },
    list: {
        height: '85%',
        padding: 10,
        marginBottom: 30
    }
})

export default Screen