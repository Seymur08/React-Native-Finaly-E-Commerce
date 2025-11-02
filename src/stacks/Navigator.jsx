import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from './AuthStack';
import TabStack from './TabStack';
import { useMMKVBoolean } from 'react-native-mmkv';
import { getToken } from '../utils/store.js';

const Stack = createNativeStackNavigator();

const Navigator = () => {
    const [isAuthenticated, setAuthenticated] = useMMKVBoolean('isAuthenticated')

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Tokeni oxu
        if (getToken()) {
            // setAuthenticated(true);
            setAuthenticated(!!getToken());

        } else {
            setAuthenticated(false);
        }
        setLoading(false);
    }, []);

    if (loading) return null; // və ya SplashScreen göstərə bilərsən

    const linking = {
        prefixes: ['demoapp://'],
        config: {
            screens: {
                Tab: {
                    path: 'tab',
                    initialRouteName: 'Home',
                    screens: {
                        Home: {
                            path: 'home',
                            initialRouteName: 'HomeScreen',
                            screens: {
                                HomeScreen: {
                                    path: 'main',
                                },
                                DetailsScreen: {
                                    path: 'details/:itemId?',
                                },
                            },
                        },
                        Profile: {
                            path: 'profile',
                            initialRouteName: 'ProfileScreen',
                            screens: {
                                ProfileScreen: {
                                    path: 'main',
                                },
                            },
                        },
                    }

                },

            },
        },
    };

    return (
        // <NavigationContainer linking={linking}>
        //     <Stack.Navigator screenOptions={{ headerShown: false }} >
        //         {isAuthenticated ? <Stack.Screen name="Tab" component={TabStack} /> : <Stack.Screen name="Auth" component={AuthStack} />}

        //     </Stack.Navigator>
        // </NavigationContainer>
        // <NavigationContainer linking={linking}>
        //     <Stack.Navigator
        //         screenOptions={{ headerShown: false }}
        //         initialRouteName={isAuthenticated ? "Tab" : "LoginScreen"}
        //     >
        //         <Stack.Screen name="Tab" component={TabStack} />
        //         <Stack.Screen name="Auth" component={AuthStack} />
        //     </Stack.Navigator>
        // </NavigationContainer>


        <NavigationContainer linking={linking}>
            <Stack.Navigator
                screenOptions={{ headerShown: false }}
                initialRouteName={isAuthenticated ? "Tab" : "Auth"}
            >
                <Stack.Screen name="Tab" component={TabStack} />
                <Stack.Screen name="Auth" component={AuthStack} />

            </Stack.Navigator>
        </NavigationContainer>


    )
}

export default Navigator
