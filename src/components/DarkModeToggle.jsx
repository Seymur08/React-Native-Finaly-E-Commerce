import { Text, TouchableOpacity, View } from 'react-native'
import { useMMKVBoolean } from 'react-native-mmkv'

const DarkModeToggle = () => {

    const [darkmode, setDarkMode] = useMMKVBoolean('darkmode')

    return (
        <TouchableOpacity onPress={() => {
            setDarkMode(prevState => !prevState)
        }} className=' bg-[#8E6CEF] w-[50px] h-6 rounded-full' >
            <Text className={`${darkmode ? 'text-white' : 'text-black'} font-bold text-center`}>
                {darkmode ? 'Dark' : 'Light'}
            </Text>
        </TouchableOpacity>
    )
}

export default DarkModeToggle

