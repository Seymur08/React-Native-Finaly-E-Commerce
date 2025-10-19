import { Text, ScrollView } from 'react-native'
import { useRoute } from '@react-navigation/native'
import FastImage from 'react-native-fast-image';
import Animated, { BounceInLeft, FadeInUp, FlipInXUp } from 'react-native-reanimated';


const Details = () => {

    const products = [
        {
            id: 1,
            title: 'Macbook Pro',
            category: 'Tech',
            image:
                'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMq=80',
            price: 1999
        },
        {
            id: 2,
            title: 'Iphone 14 Pro',
            category: 'Tech',
            image: 'https://m.media-amazon.com/images/I/61HHS0HrjpL._UF1000,1000_QL80_.jpg',
            price: 999
        },
        {
            id: 3,
            title: 'Football',
            category: 'Sports',
            image: 'https://contents.mediadecathlon.com/p2154018/k$62eddd5da1ca0c3add68b47c60eee952/football- size - 5 - first - kick -for-kids - ages - to - 12 - years - yellow.jpg',
            price: 49
        },
        {
            id: 4,
            title: 'Pizza',
            category: 'Food',
            image:
                'https://www.tasteofhome.com/wp-content/uploads/2018/01/Homemade-Pizza_EXPS_FT23_376_EC_120123_3.jpg',
            price: 19
        },
    ]

    const route = useRoute();
    const { itemId } = route.params

    const item = products.find(p => p.id === parseInt(itemId));

    return (
        <Animated.View
            className='flex-1'
            entering={FlipInXUp.delay(0).duration(1000)}

            exiting={FlipInXUp.delay(0).duration(1000)}
        > 
            <ScrollView className="flex-1 p-4">
                <FastImage resizeMode='contain' style={{ height: 250, borderRadius: 10, backgroundColor: 'lightgrey' }} source={{ uri: item?.image }} />
                <Text>{item?.id}</Text>
                <Text>{item?.title}</Text>
                <Text>{item?.category}</Text>
                <Text>{item?.price}</Text>
            </ScrollView>

        </Animated.View>
    )
}

export default Details

