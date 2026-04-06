import { View, Text, TextInput, Image } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import AppButton from '@/components/ui/AppButton'

export default function DaftarScreen() {
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [konfirmasi, setKonfirmasi] = useState('')

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center', alignItems: 'center' }}>

        <Image
          source={require('../assets/images/sate.png')}
          style={{ width: 320, height: 120, resizeMode: 'cover' }}
        />

        <View style={{ marginTop: 16, gap: 6, alignItems: 'center' }}>
          <Text style={{ fontSize: 26, fontWeight: '700' }}>Daftar dulu</Text>
          <Text style={{ fontSize: 13, color: '#555', textAlign: 'center', lineHeight: 20 }}>
            Daftarin akun kamu disini, isi yang lengkap ya data yang aku minta, jangan sampe ngga!
          </Text>
        </View>

        <View style={{ marginTop: 28, width: '100%', gap: 12 }}>
          <TextInput
            placeholder="Nama Lengkap"
            placeholderTextColor={'#48484852'}
            value={nama}
            onChangeText={setNama}
            style={{
              borderWidth: 1,
              borderColor: '#e4e4e4',
              borderRadius: 10,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 14,
            }}
          />
          <TextInput
            placeholder="Email"
            placeholderTextColor={'#48484852'}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={{
              borderWidth: 1,
              borderColor: '#e4e4e4',
              borderRadius: 10,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 14,
            }}
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor={'#48484852'}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={{
              borderWidth: 1,
              borderColor: '#e4e4e4',
              borderRadius: 10,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 14,
            }}
          />
          <TextInput
            placeholder="Konfirmasi Password"
            placeholderTextColor={'#48484852'}
            value={konfirmasi}
            onChangeText={setKonfirmasi}
            secureTextEntry
            style={{
              borderWidth: 1,
              borderColor: '#e4e4e4',
              borderRadius: 10,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 14,
            }}
          />
        </View>

        <View style={{ marginTop: 24, width: '100%' }}>
          <AppButton title="Daftar!" color="#4CAF50" onPress={() => router.push('/login')} />
        </View>

      </View>
    </SafeAreaView>
  )
}