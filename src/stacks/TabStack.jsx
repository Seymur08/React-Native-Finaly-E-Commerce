import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

import { StyleSheet, View } from 'react-native'
import HomeStack from './HomeStack';
import ProfileStack from './ProfileStack';

// import { View, Platform } from 'react-native';
import { useLinkBuilder } from '@react-navigation/native';
import { Text, PlatformPressable } from '@react-navigation/elements';
import HomeActive from "../assets/icons/houseActive.svg";
import Home from "../assets/icons/house.svg";
import UserActive from "../assets/icons/userActive.svg";
import User from "../assets/icons/user.svg";



const TabStack = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: "#2020d5ff",
                tabBarInactiveTintColor: "#a8a8ad"
            }}
        >
            <Tab.Screen
                options={{
                    tabBarIcon: ({ focused }) => focused ? <HomeActive /> : <Home />

                }} name="Home" component={HomeStack} />
            <Tab.Screen
                options={{
                    tabBarIcon: ({ focused }) => focused ? <UserActive /> : <User />

                }} name="Profile" component={ProfileStack} />
        </Tab.Navigator>
    )
}

export default TabStack

const styles = StyleSheet.create({})