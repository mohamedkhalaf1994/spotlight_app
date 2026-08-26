import { Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import ClerkAndConvexProvider from "../../providers/ClerkAndConvexProvider";
import { tokenCache } from "../../cache";
import InitialLayout from "../../components/InitialLayout";
export default function RootLayout() {

  const clerkPublishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
  // شرط امان للتاكد من وجود المفتاح او اظهار رسالة خطا
  if(!clerkPublishableKey){
    throw new Error(
      "Missng PublishableKey. please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env"
    );
  }
  return( 

    <ClerkAndConvexProvider>


     {/* استخدمناها للحفاظ على المنطقه الامنه للابتعاد عن الكاميرا الاماميه وشريط الوقت والتاريخ والبطاريه */}
    <SafeAreaProvider>
      {/*بتعمل مساحات تلقائيه بين المحتوى وبين ادوات الجهاز  */}
  <SafeAreaView style={{flex: 1, backgroundColor: "#ccc"}}>
      {/*نظام التنقل الأساسي. تخفي شريط العنوان الافتراضي في كل الشاشات للتحكم الكامل في التصميم */}
  <InitialLayout/>
    
  </SafeAreaView>
    </SafeAreaProvider>
    </ClerkAndConvexProvider>
    
  )
}
