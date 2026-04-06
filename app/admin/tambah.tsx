import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ArrowLeft } from 'lucide-react-native'
import { router } from 'expo-router'
import AppButton from '@/components/ui/AppButton'

export default function TambahMenuScreen() {
  const [namaMenu, setNamaMenu] = useState('')
  const [harga, setHarga] = useState('')
  const [deskripsi, setDeskripsi] = useState('')

  const formValid = namaMenu !== '' && harga !== '' && deskripsi !== ''

  const handleTambah = () => {
    // nanti bisa dihubungkan ke backend
    router.back()
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>

      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 12, gap: 12 }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color="#000" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '700' }}>Tambah Menu</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ paddingHorizontal: 24 }}>

        <View style={{ gap: 12, marginTop: 12 }}>
          <TextInput
            placeholder="Nama Menu"
            value={namaMenu}
            onChangeText={setNamaMenu}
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
            placeholder="Harga (contoh: 15000)"
            value={harga}
            onChangeText={setHarga}
            keyboardType="numeric"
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
            placeholder="Deskripsi Menu"
            value={deskripsi}
            onChangeText={setDeskripsi}
            multiline
            numberOfLines={4}
            style={{
              borderWidth: 1,
              borderColor: '#e4e4e4',
              borderRadius: 10,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 14,
              textAlignVertical: 'top',
              height: 120,
            }}
          />
        </View>

        <View style={{ marginTop: 24 }}>
          <AppButton
            title="Tambah Menu"
            color={formValid ? '#4CAF50' : '#e4e4e4'}
            onPress={formValid ? handleTambah : undefined}
          />
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  )
}