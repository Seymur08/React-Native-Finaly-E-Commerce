import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import HomePage from '../screens/HomePage.jsx'
import Profile from '../screens/Profile.tsx'

const Stack = createNativeStackNavigator();

const ProfileStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="ProfileScreen" component={Profile} />
        </Stack.Navigator>
    )
}

export default ProfileStack

