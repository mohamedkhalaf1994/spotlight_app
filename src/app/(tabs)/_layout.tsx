import { Tabs } from 'expo-router'
import { Ionicons } from "@expo/vector-icons"
import { COLORS } from '../../../constants/theme'

const TabsLayout = () => {
  return (
    // المكان اللى بنحط فيه الايقونات اللى بتمثل التنقل بين الصفحات 
    <Tabs
      // تنسيق الايقونات والمكان الخاص بها
      screenOptions={{
        tabBarLabel: () => null, // إخفاء النص أسفل الأيقونة
        headerShown: false,      // إخفاء شريط العنوان العلوي
        tabBarActiveTintColor: COLORS.primary,   // لون الأيقونة النشطة
        tabBarInactiveTintColor: COLORS.grey,    // لون الأيقونة غير النشطة
        tabBarStyle: {
          backgroundColor: "black",
          borderTopWidth: 0,
          position: "absolute", // لجعل الشريط يطفو فوق المحتوى
          elevation: 0,         // إزالة الظل في الأندرويد
          height: 40,
          paddingBottom: 8
        }
      }}
    >
      {/* اشكال والوان واحجام الايقونات لكل صفحة */}
      <Tabs.Screen name='index' options={{ tabBarIcon: ({size, color}) => <Ionicons name='home' size={size} color={color}/> }}/>
      <Tabs.Screen name='bookmarks' options={{ tabBarIcon: ({size, color}) => <Ionicons name='bookmarks' size={size} color={color}/> }}/>
      
      {/* زر مميز دائماً بلون ثابت */}
      <Tabs.Screen name='create' options={{ tabBarIcon: ({size}) => <Ionicons name='add-circle' size={size} color={COLORS.primary}/> }}/>
      
      <Tabs.Screen name='notifications' options={{ tabBarIcon: ({size, color}) => <Ionicons name='heart' size={size} color={color}/> }}/>
      <Tabs.Screen name='profile' options={{ tabBarIcon: ({size, color}) => <Ionicons name='person-circle' size={size} color={color}/> }}/>
    </Tabs>
  )
}

export default TabsLayout