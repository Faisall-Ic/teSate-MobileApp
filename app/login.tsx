import { View, Text, TextInput, Image } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import AppButton from '@/components/ui/AppButton'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const emailValid = email.includes('@gmail.com')
  const passwordValid = password.length >= 8
  const formValid = emailValid && passwordValid

  const handleLogin = () => {
    if (email === 'admin@gmail.com') {
      router.push('/admin')
    } else {
      router.push({
        pathname: '/(tabs)',
        params: { email, password }
      })
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center', alignItems: 'center' }}>

        <Image
          source={require('../assets/images/sate.png')}
          style={{ width: 120, height: 120, resizeMode: 'contain' }}
        />

        <View style={{ marginTop: 16, gap: 6, alignItems: 'center' }}>
          <Text style={{ fontSize: 26, fontWeight: '700' }}>Masuk dulu</Text>
          <Text style={{ fontSize: 13, color: '#555', textAlign: 'center', lineHeight: 20 }}>
            Masuk ke akun kamu dulu ya, biar bisa langsung pesen!
          </Text>
        </View>

          <Text style={{marginTop: 26, marginEnd:88, textAlign:'left', paddingBottom:4, fontSize:11}}>*masuk dengan admin@gmail.com jika anda Admin</Text>
        <View style={{  width: '100%', gap: 12 }}>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={{
              borderWidth: 1,
              borderColor: emailValid || email === '' ? '#e4e4e4' : 'red',
              borderRadius: 10,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 14,
            }}
          />
          {!emailValid && email !== '' && (
            <Text style={{ fontSize: 12, color: 'red', marginTop: -8 }}>
              Email harus menggunakan @gmail.com
            </Text>
          )}

          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={{
              borderWidth: 1,
              borderColor: passwordValid || password === '' ? '#e4e4e4' : 'red',
              borderRadius: 10,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 14,
            }}
          />
          {!passwordValid && password !== '' && (
            <Text style={{ fontSize: 12, color: 'red', marginTop: -8 }}>
              Password minimal 8 karakter
            </Text>
          )}
        </View>

        <View style={{ marginTop: 24, width: '100%', gap: 12 }}>
          <AppButton
            title="Masuk!"
            color={formValid ? '#4CAF50' : '#e4e4e4'}
            onPress={formValid ? handleLogin : undefined}
          />

          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 4 }}>
            <Text style={{ fontSize: 14, color: '#555' }}>Belum Punya Akun?</Text>
            <Text
              onPress={() => router.push('/daftar')}
              style={{ fontSize: 14, color: '#4CAF50', textDecorationLine: 'underline' }}
            >
              Daftar
            </Text>
          </View>
        </View>

      </View>
    </SafeAreaView>
  )
}