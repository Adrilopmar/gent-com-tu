import AntDesign from '@expo/vector-icons/AntDesign';
import { Tabs } from "expo-router";

export default function Layout(){
    return(
        <Tabs 
            screenOptions={{
                tabBarActiveTintColor: '#007AFF',
                tabBarStyle:{ backgroundColor : '#fff' }
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: '',
                    tabBarIcon: ({ color }) => 
                        <AntDesign name="home" size={24} color={color} />
                }}
            />
            <Tabs.Screen
                name="user"
                options={{
                    title: '',
                    tabBarIcon: ({ color }) => 
                        <AntDesign name="user" size={24} color={color} />
                }}
            />
        </Tabs>
    )
}