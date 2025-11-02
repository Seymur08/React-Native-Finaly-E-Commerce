import { ScrollView, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import FastImage from 'react-native-fast-image'
import { useNavigation } from '@react-navigation/native'


const Category = ({ products }) => {
    const navigation = useNavigation();


    return (
        <View>
            {/* Categories */}
            <View className="flex-row justify-between items-center mb-2">
                <Text className="text-lg font-bold ">Categories</Text>
                <TouchableOpacity onPress={() => navigation.navigate('CategoriesScreen')}>
                    <Text className="text-gray-500 font-semibold">See All</Text>
                </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {products?.map((item, index) => (
                    <View key={index} className="items-center mr-5">
                        <FastImage
                            source={{ uri: item.images[0] }}
                            style={{ width: 64, height: 64, borderRadius: 32, marginBottom: 4 }}
                            resizeMode={FastImage.resizeMode.cover}
                        />
                        <Text className="text-gray-700">{item.category}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    )
}

export default Category

