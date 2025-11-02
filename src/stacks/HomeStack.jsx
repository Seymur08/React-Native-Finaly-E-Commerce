import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from '../screens/Home/HomePage.jsx'
import Details from '../screens/Home/Details.jsx'
import Discounteditems from '../screens/Home/Discounteditems.jsx'
import CategoriesScreen from '../screens/Home/CategoriesScreen.jsx'
import SelectedCategoriesScreen from '../screens/Home/SelectedCategoriesScreen.jsx'
import ProductDetailScreen from '../screens/Home/ProductDetailScreen.jsx'
import BasketScreen from '../screens/Home/BasketScreen.jsx'
import EmptyBasketScreen from '../screens/Home/EmptyBasketScreen.jsx'
import OrderSuccessScreen from '../screens/Home/OrderSuccessScreen.jsx'
import SimilarProductsScreen from '../screens/Home/SimilarProductsScreen.jsx'
import SearchProductsScreen from '../screens/Home/SearchProductsScreen.jsx'

const Stack = createNativeStackNavigator();

const HomeStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="HomeScreen" component={HomePage} />
            <Stack.Screen options={{ animation: 'none' }} name="DetailsScreen" component={Details} />
            <Stack.Screen name="DiscounteditemsScreen" component={Discounteditems} />
            <Stack.Screen name="CategoriesScreen" component={CategoriesScreen} />
            <Stack.Screen name="SelectedCategoriesScreen" component={SelectedCategoriesScreen} />
            <Stack.Screen name="ProductDetailScreen" component={ProductDetailScreen} />
            <Stack.Screen name="BasketScreen" component={BasketScreen} />
            <Stack.Screen name="EmptyBasketScreen" component={EmptyBasketScreen} />
            <Stack.Screen name="OrderSuccessScreen" component={OrderSuccessScreen} />
            <Stack.Screen name="SimilarProductsScreen" component={SimilarProductsScreen} />
            <Stack.Screen name="SearchProductsScreen" component={SearchProductsScreen} />




        </Stack.Navigator>

    )
}

export default HomeStack

