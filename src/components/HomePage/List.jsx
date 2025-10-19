import { Text, View, FlatList, TouchableOpacity } from 'react-native'
// import { Link } from '@react-navigation/native'
import { useNavigation } from '@react-navigation/native';
import StyledText from '../StyledText.jsx'
import FastImage from 'react-native-fast-image'


const List = ({ data, title }) => {

    const navigation = useNavigation();


    return (
        <>
            <StyledText value={title} className='ml-4 mb-2 mt-5 text-2xl text-yellow-100 font-pippins-bold' />
            {/* <Link screen='DetailsScreen' className='ml-[20px]'>Go to details</Link> */}


            <FlatList contentContainerStyle={{ padding: 10 }} horizontal data={data} showsHorizontalScrollIndicator={true} renderItem={({ item }) => (
                <TouchableOpacity onPress={() => {
                    navigation.navigate('DetailsScreen', { itemId: item.id })
                }} key={item.id} className='p-4 m-2 border-2 rounded-[10px] border-blue-400 ' >

                    <FastImage resizeMode='contain'
                        source={{ uri: item.image }}
                        style={{ width: 150, height: 150 }}

                    />

                    <StyledText value={item.title} style={{ fontSize: 18, fontWeight: "bold" }} />
                    <StyledText value={item.category} />
                    <StyledText value={item.price} />
                </TouchableOpacity>
            )} />
        </>
    )
}

export default List