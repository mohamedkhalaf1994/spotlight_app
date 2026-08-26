import React from 'react'
import { Redirect } from 'expo-router'

const Index = () => {
  // بتوجهنا تلقائى للصفحه الرئيسه فى التطبيق
  return <Redirect href="/(auth)/login"/>
}

export default Index