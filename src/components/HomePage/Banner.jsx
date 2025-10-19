import { StyleSheet, Text, TouchableOpacity, View, FlatList } from 'react-native'

const Banner = () => {

    const item = [
        {
            id: 1,
            message: '50% endirim',
            bgColor: 'bg-blue-400'
        },
        {
            id: 2,
            message: '30% endirim',
            bgColor: 'bg-yellow-400'
        },
        {
            id: 3,
            message: '40% endirim',
            bgColor: 'bg-red-400'
        }
    ]

    return (
        <FlatList showsHorizontalScrollIndicator={false} horizontal contentContainerClassName='px-4 my-5 gap-4' data={item} renderItem={({ item }) => <TouchableOpacity className={`${item.bgColor} rounded-lg w-[95%] h-[160px] justify-center items-center `} >
            <Text className='text-center text-white text-2xl font-medium' >{item.message}</Text>
        </TouchableOpacity>} />
    )
}

export default Banner

