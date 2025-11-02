import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import HomePage from '../screens/HomePage.jsx'
import FavouritesScreen from '../screens/FavouritesScreen.jsx'

const Stack = createNativeStackNavigator();

const Favourites = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="FavouritesScreen" component={FavouritesScreen} />
        </Stack.Navigator>
    )
}

export default Favourites

