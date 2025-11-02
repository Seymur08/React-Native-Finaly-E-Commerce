
import React, { useEffect, useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Bell } from "lucide-react-native";
import { TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Icons } from "../assets/icons";
import NotNotification from "../components/NotNotification.jsx";


const NotificationScreen = () => {

    const [notifications, setNotifications] = useState([]);

    const loadNotifications = async () => {
        const stored = await AsyncStorage.getItem("notifications");
        const parsed = stored ? JSON.parse(stored) : [];
        setNotifications(parsed);
    };

    useEffect(() => {
        loadNotifications();
        const interval = setInterval(loadNotifications, 3000);
        return () => clearInterval(interval);
    }, []);


    const markAsRead = async (id) => {
        const updated = notifications.map((n) =>
            n.id === id ? { ...n, unread: false } : n
        );
        setNotifications(updated);
        await AsyncStorage.setItem("notifications", JSON.stringify(updated));
    };

    const clearAll = async () => {
        await AsyncStorage.removeItem("notifications");
        setNotifications([]);
    };

    return (
        <View className="flex-1 bg-white">
            {/* Header */}
            <View className={`flex-row items-center ${notifications.length > 0 ? 'justify-between' : 'justify-center'} px-5 mt-5`}>
                <View className="mt-14 mb-6 items-center">
                    <Text className="text-xl font-semibold text-black">Notifications</Text>
                </View>
                {notifications.length > 0 &&
                    <TouchableOpacity
                        onPress={() => clearAll()}
                        className="mt-14 mb-6 items-center px-4 rounded-full bg-[#8E6CEF]">
                        <Text className="text-xl font-semibold text-black">Clear All</Text>
                    </TouchableOpacity>}
            </View>

            {/* Notifications */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 40 }}
                className="px-4"
            >
                {notifications.length === 0 ? (
                    <NotNotification />
                ) : (
                    notifications.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            onPress={() => markAsRead(item.id)}
                            className="flex-row items-start bg-gray-100 rounded-2xl p-4 mb-3"
                        >
                            <View className="relative mt-1">
                                <Icons.Bell />
                                {item.unread && (
                                    <View className="absolute right-0 top-0 w-2.5 h-2.5 bg-red-500 rounded-full" />
                                )}
                            </View>

                            <View className="ml-3 flex-1">
                                <Text className="text-black font-semibold text-[15px] leading-5">
                                    {item.title}
                                </Text>
                                <Text className="text-gray-800 text-[14px] leading-5 mt-1">
                                    {item.text}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    ))
                )}
            </ScrollView>

        </View> 
    );
};

export default NotificationScreen;
