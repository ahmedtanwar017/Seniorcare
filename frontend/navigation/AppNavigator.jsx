import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import SosScreen from '../screens/SosScreen';
import ContactsScreen from '../screens/ContactsScreen';
import HealthScreen from '../screens/HealthScreen';


const Stack = createNativeStackNavigator();


export default function AppNavigator() {
return (
<Stack.Navigator initialRouteName="Home">
<Stack.Screen name="Home" component={HomeScreen} />
<Stack.Screen name="SOS" component={SosScreen} />
<Stack.Screen name="Contacts" component={ContactsScreen} />
<Stack.Screen name="Health" component={HealthScreen} />
</Stack.Navigator>
);
}