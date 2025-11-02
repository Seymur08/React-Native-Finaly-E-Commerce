import React, { useEffect } from 'react';
import { View, Text } from 'react-native';

export default function SplashScreen({ onFinish }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onFinish(); 
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <View className="flex-1 justify-center items-center bg-[#8E6CEF]">
            <Text className="text-white text-[32px] font-bold text-[#FBFBFB]">
                Shop.
            </Text>
        </View>

    );

}

