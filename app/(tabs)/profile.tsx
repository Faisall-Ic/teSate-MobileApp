import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ArrowLeft, Settings, ChevronRight } from 'lucide-react-native'
import { router, useLocalSearchParams } from 'expo-router'
import AppButton from '@/components/ui/AppButton'

export default function ProfileScreen() {
  const { email, password } = useLocalSearchParams()

  const displayEmail = 'muhamadfaisal@gmail.com'
  const displayPassword = '12345678'
  const alamat = 'Jl. Bambu Apus 3, Jakarta Timur'


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>

      {/* Header Hijau */}
      <View style={{ backgroundColor: '#4CAF50', paddingHorizontal: 24, paddingVertical: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color="#fff" />
        </TouchableOpacity>
        <Settings size={22} color="#fff" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ paddingHorizontal: 24, marginTop: 24 }}>

        <View style={{ gap: 12 }}>
          <TextInput
            value={displayEmail}
            editable={false}
            style={{ borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, color: '#333' }}
          />
          <TextInput
            value={alamat}
            editable={false}
            style={{ borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, color: '#333' }}
          />
          <TextInput
            value={displayPassword}
            editable={false}
            secureTextEntry
            style={{ borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, color: '#333' }}
          />
        </View>

        <View style={{ marginTop: 24, gap: 4 }}>
          <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 }}>
            <Text style={{ fontSize: 14 }}>Kebijakan dan Privasi</Text>
            <ChevronRight size={18} color="#888" />
          </TouchableOpacity>
          <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 }}>
            <Text style={{ fontSize: 14 }}>Riwayat Order</Text>
            <ChevronRight size={18} color="#888" />
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 32 }}>
          <AppButton title="Edit Profile" color="#222" onPress={() => {}} />
          <AppButton title="Keluar" color="#D91A5A" onPress={() => router.push('/login')} />
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  )
}