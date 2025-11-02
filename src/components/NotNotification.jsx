import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import notification from "../assets/images/notification.png";
import { useNavigation } from "@react-navigation/native";


const NotNotification = () => {

    const navigation = useNavigation();

    return (
        <SafeAreaView className="flex-1 items-center mt-20 ">
            {/* Content */}
            <View className="flex-1 items-center justify-center">
                <Image
                    source={notification}
                    className="w-24 h-24"
                />
                <Text className="text-gray-700 text-lg mt-6">No Notification yet</Text>


                <TouchableOpacity
                    onPress={() => navigation.navigate("Home")}
                    className="mt-6 bg-violet-500 px-8 py-3 rounded-full">
                    <Text className="text-white text-base font-semibold">
                        Explore Products
                    </Text>
                </TouchableOpacity>
            </View>


        </SafeAreaView>
    );
}

export default NotNotification
