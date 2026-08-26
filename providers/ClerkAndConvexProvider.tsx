import { ClerkProvider, useAuth } from '@clerk/clerk-expo'
import { ConvexProviderWithClerk } from 'convex/react-clerk'
import { ConvexReactClient } from 'convex/react'
import { tokenCache } from '../cache'

const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, { // إنشاء الاتصال مع قاعدة البيانات
  unsavedChangesWarning: false,
});

    //تعريف المكون الغلاف
const ClerkAndConvexProvider = ({ children }: { children: React.ReactNode} ) => {

  return (
    
    <ClerkProvider tokenCache={tokenCache} publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!}> {/*البوابة الخارجية: إدارة وتأمين الحسابات*/}
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}> {/* البوابة الداخلية: ربط الحسابات بقاعدة البيانات */}
        {children} {/* المكونات والشاشات الفعلية للتطبيق */}
      </ConvexProviderWithClerk>
    </ClerkProvider>
  

  )
}

export default ClerkAndConvexProvider