import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import HomePage from '../screens/HomePage.jsx'
import Profile from '../screens/Profile.tsx'
import Notificationcreen from '../screens/Notificationcreen.jsx'

const Stack = createNativeStackNavigator();

const NotificationStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Notificationcreen" component={Notificationcreen} />
        </Stack.Navigator>
    )
}

export default NotificationStack

