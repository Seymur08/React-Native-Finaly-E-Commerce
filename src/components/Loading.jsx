import { View, ActivityIndicator } from 'react-native'


const Loading = () => {
    return (
        <View className="w-screen h-screen items-center justify-center absolute z-10 top-0 left-0 bg-black/30 ">
            <ActivityIndicator size="large" color="white" />
        </View>
    )
}

export default Loading

