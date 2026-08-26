import { useAuth } from "@clerk/clerk-expo"
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

const InitialLayout = () => {

    const {isLoaded,isSignedIn} = useAuth(); //للتاكد من فححص البيانات واذا كان المستخدم مسجل دخول او لا 
    const segments = useSegments(); // عشان نعرف المستخدم واقف فى اى قسم بالظبط
    const router = useRouter(); // اداة تنقل عامة، هنستخدمها نحول المستخدم لأي صفحة (تسجيل دخول أو تابات)
    useEffect(() => {
        if(!isLoaded) return; //اذا لم ينتهى التحميل توقف فورا ولا تكمل باقى الاوامر 

        const inAuthScreen = segments[0] === "(auth)"; //هل المستخدم موجود حاليا فى صفحة تسجيل الدخول
        if(!isSignedIn && !inAuthScreen){ //اذا لم يكن المستخدم مسجل دخول و لم يكن فى صفحة تسجيل الدخول
            router.replace("/(auth)/login"); // حول المستخدم على صفحة تسجيل الدخول 
        }else if(isSignedIn && inAuthScreen){ //اذا كان فى صفحه تسجيل الدخول وكان قد سجل دخوله بالفعل
            router.replace("/(tabs)"); //ارسله الى صفحات التطبيق
        }
    }, [isLoaded, isSignedIn, segments]) // أعد تنفيذ الكود ده كل ما يتغير أي من الثلاثة: التحميل، حالة الدخول، أو مكان المستخدم

        if(!isLoaded) return null; //اذا لم يكن التححميل قد اكتمل رجع شاشه فاضيه للمستخدم
    return <Stack screenOptions={{ headerShown: false}}  /> // احضر صفحات التطبيق بدون شريط العنوان العلوى 
}

export default InitialLayout