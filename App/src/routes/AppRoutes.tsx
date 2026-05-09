import { NavigationContainer } from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../Screens/HomeScreen/HomeScreen";
import CreateMissionScreen from "../Screens/CreateMission/CreateMissionScreen";
import MissionScreen from "../Screens/MissionScreen/MissionScreen";
import NotificationScreen from "../Screens/NotificationScreen/NotificationScreen";

const Stack = createNativeStackNavigator();

export default function AppRoutes() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen name="Mission" component={MissionScreen} />
        <Stack.Screen name="CreateMission" component={CreateMissionScreen} />
        <Stack.Screen name="Notification" component={NotificationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
