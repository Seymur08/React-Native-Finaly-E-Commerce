import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from "../screens/Login.tsx"
import CreateAccountScreen from "../screens/Auth/CreateAccountScreen.jsx";
import LoginScreen from "../screens/Auth/LoginScreen.jsx";

const Stack = createNativeStackNavigator();

const AuthStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {/* <Stack.Screen name="LoginScreen" component={Login} /> */}
            <Stack.Screen name="LoginScreen" component={LoginScreen} />
            <Stack.Screen name="CreateAccountScreen" component={CreateAccountScreen} />
        </Stack.Navigator>
    )
}

export default AuthStack

