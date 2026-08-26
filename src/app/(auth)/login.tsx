import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from '../../../styles/auth.styles'
import { Ionicons } from "@expo/vector-icons"
import { COLORS } from '@/constants/theme'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { Image } from 'react-native'
import { useSSO } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'

const login = () => {

    const {startSSOFlow} = useSSO();
    const router = useRouter();
    const handleGoogleSignIn = async () => {

        try {
            const { createdSessionId, setActive } = await startSSOFlow({ strategy: "oauth_google"});

            if(setActive && createdSessionId){
                setActive({session: createdSessionId});
                router.replace("/(tabs)")
            }
        } catch (error) {
            console.log("Oauth error:", error);
        }
    }
  return (


    <SafeAreaView style={styles.container}>
    <StatusBar style="dark" />
        {/* BRAND SECTION */}
        <View style={styles.brandSection}>
        <Ionicons name='leaf' size={32} color={COLORS.primary} />
        </View>
        <View>
        <Text style={styles.appName}>spotlight</Text>
        <Text style={styles.tagline}>don't miss anything</Text>
        </View>

        {/* ILLUSTRATION */}
        <View style={styles.illustrationContainer}>
        <Image 
        source={require("../../../assets/images/image.png")}
        style={styles.illustration}
        resizeMode='cover'
        />
        </View>
        {/* LOGIN SECTION  */}
        <View style={styles.loginSection}>
        <TouchableOpacity style={styles.googleButton}
         activeOpacity={0.9} 
         onPress={handleGoogleSignIn}>
            <View style={styles.googleIconContainer}>
                <Ionicons name='logo-google' size={22} color={COLORS.surface} />
            </View>
            <Text style={styles.googleButtonText}>Continue With Google</Text>
        </TouchableOpacity>
        <Text style={styles.termsText}>By continuing, you agree to our Terms and Privacy Policy</Text>

        </View>
        </SafeAreaView>
  )
}

export default login