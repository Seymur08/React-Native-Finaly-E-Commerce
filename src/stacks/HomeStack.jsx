import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from '../screens/Home/HomePage.jsx'
import Details from '../screens/Home/Details.jsx'
import Discounteditems from '../screens/Home/Discounteditems.jsx'

const Stack = createNativeStackNavigator();

const HomeStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="HomeScreen" component={HomePage} />
            <Stack.Screen options={{ animation: 'none' }} name="DetailsScreen" component={Details} />
            <Stack.Screen name="DiscounteditemsScreen" component={Discounteditems} />
        </Stack.Navigator>
    )
}

export default HomeStack

