import { Text, TouchableOpacity, View } from 'react-native'
import { useMMKVBoolean } from 'react-native-mmkv'

const DarkModeToggle = () => {

    const [darkmode, setDarkMode] = useMMKVBoolean('darkmode')

    return (
        <TouchableOpacity onPress={() => {
            setDarkMode(prevState => !prevState)
        }} className=' bg-orange-500 w-[40px] rounded-full mt-5 ml-5' >
            <Text className='font-bold text-center'>{darkmode ? "light" : "dark"}</Text>
        </TouchableOpacity>
    )
}

export default DarkModeToggle

