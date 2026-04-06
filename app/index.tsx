import { View, Text, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import AppButton from '@/components/ui/AppButton'

export default function StartScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center', alignItems: 'center' }}>

        <Image
          source={require('../assets/images/sate.png')}
          style={{ width: 380, height: 180, resizeMode: 'cover' }}
        />

        <View style={{ marginTop: 32, gap: 12, alignItems: 'center' }}>
          <Text style={{ fontSize: 28, fontWeight: '700', textAlign: 'center' }}>
            Pet Cepet, Sen Pesen!
          </Text>
          <Text style={{ fontSize: 14, color: '#555', textAlign: 'center', lineHeight: 22 }}>
            Pengantaran ke rumah, dan reservasi online untuk sate Cak Awih
          </Text>
        </View>

        <View style={{ marginTop: 32, width: '100%', gap: 12 }}>
          <AppButton title="Pesan Sekarang!" color="#4CAF50" onPress={() => router.push('/login')} />
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 4 }}>
            <Text style={{ fontSize: 14, color: '#555' }}>Sudah Punya Akun?</Text>
            <Text
              onPress={() => router.push('/login')}
              style={{ fontSize: 14, color: '#4CAF50', textDecorationLine: 'underline' }}
            >
              Masuk
            </Text>
          </View>
        </View>

      </View>
    </SafeAreaView>
  )
}