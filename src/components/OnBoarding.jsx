import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FastImage from 'react-native-fast-image'
import Animated, { BounceInLeft, FadeInUp, FlipInXUp } from 'react-native-reanimated';



const OnBoarding = () => {
    return (
        <>
            <Animated.View className="flex-1 justify-center items-center bg-white">
                <FastImage
                    style={{ width: 280, height: 280 }}
                    source={require('../assets/images/HandLoding.gif')}
                >
                </FastImage>
            </Animated.View>

            <View>
                <Text className='text-center text-3xl font-semibold text-grey-800 mb-5'>
                    Welcome My App
                </Text>
            </View>

        </>
    )
}

export default OnBoarding

const styles = StyleSheet.create({})