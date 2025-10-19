import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import List from '../../components/HomePage/List.jsx'
import Banner from '../../components/HomePage/Banner.jsx'
import { Link } from '@react-navigation/native'
import { useMMKVBoolean } from 'react-native-mmkv';
import StyledView from '../../components/StyledView.jsx'
import DarkModeToggle from '../../components/DarkModeToggle.jsx'
import api from "../../utils/axios.js"



const HomePage = () => {


    const categories = [
        {
            id: 1,
            title: 'All',

        },
        {
            id: 2,
            title: 'Tech',
        },
        {
            id: 3,
            title: 'Sports',
        },
        {
            id: 4,
            title: 'Food',
        },
        {
            id: 5,
            title: 'Movies',
        },
        {
            id: 6,
            title: 'Fashion',
        },
        {
            id: 7,
            title: 'Books',
        },
    ]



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

    const fetchData = async () => {
        try {
            const res = await api.get('/users')
            console.log(res.data)
        } catch (error) {
            console.log("res.data : ", error)
        }
    }

    useEffect(() => {
        fetchData();
    }, [])


    return (

        <StyledView>
            <ScrollView showsVerticalScrollIndicator={true}>

                <DarkModeToggle />
                <Banner />

                <Link screen='DiscounteditemsScreen' className=' ml-[10px] mb-[10px] underline'>see disconnected products</Link>

                <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                    {categories.map((item) => (
                        <TouchableOpacity
                            key={item.id} className='p-4 w-[90px] h-[auto] bg-blue-400 rounded-[10px]  m-2 flex items-center  mt-5 ml-5' >
                            <Text className='text-white' >{item.title}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <List data={products} title="Progucts" />
                <List data={products} title="Blogs" />

            </ScrollView>
        </StyledView>

    )
}

export default HomePage

const styles = StyleSheet.create({})