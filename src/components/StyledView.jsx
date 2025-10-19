import { View } from 'react-native'
import { useMMKVBoolean } from 'react-native-mmkv';



const StyledView = ({ children }) => {

    const [darkmode, setDarkMode] = useMMKVBoolean('darkmode')

    return (
        // <View className={`${darkmode ? 'bg-black-800' : "bg-white-800"}`}>
        //     {children}
        // </View>
        <View className={`${darkmode ? 'bg-slate-800' : "bg-white"}`} >
            {children}
        </View>
    )
}

export default StyledView

