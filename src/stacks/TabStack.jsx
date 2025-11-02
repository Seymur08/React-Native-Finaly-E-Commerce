import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

import { StyleSheet, View } from 'react-native'
import HomeStack from './HomeStack';
import ProfileStack from './ProfileStack';
import HomeActive from "../assets/icons/houseActive.svg";
import Home from "../assets/icons/house.svg";
import UserActive from "../assets/icons/userActive.svg";
import User from "../assets/icons/user.svg";
import Notificationcreen from './NotificationStack.jsx'
import FavouritesStack from './FavouritesStack.jsx'
import { Icons } from '../assets/icons/index.js';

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
                    tabBarIcon: ({ focused }) => focused ? <Icons.ActivenNotification /> : <Icons.Notification />

                }} name="Notifications" component={Notificationcreen} />
            <Tab.Screen
                options={{
                    tabBarIcon: ({ focused }) => focused ? <Icons.ActivaFavourites /> : <Icons.Favourites />

                }} name="Favourites" component={FavouritesStack} />
            <Tab.Screen
                options={{
                    tabBarIcon: ({ focused }) => focused ? <UserActive /> : <User />

                }} name="Profile" component={ProfileStack} />
        </Tab.Navigator>
    )
}

export default TabStack

const styles = StyleSheet.create({})