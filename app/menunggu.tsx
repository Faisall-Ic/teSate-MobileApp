import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ArrowLeft, Search } from 'lucide-react-native'
import { router, useLocalSearchParams } from 'expo-router'

const orderItems = [
  { id: '1', label: '2x Sate Ayam Cik', harga: 'Rp 30.000' },
  { id: '2', label: 'Biaya Aplikasi', harga: 'Rp 2.000' },
  { id: '3', label: 'Biaya Pesan Antar', harga: 'Rp 5.000' },
]

export default function MenungguScreen() {
  const { email } = useLocalSearchParams()

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 12 }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color="#000" />
        </TouchableOpacity>
        <Search size={22} color="#000" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ paddingHorizontal: 24 }}>

        <View style={{ alignItems: 'center', marginTop: 16, marginBottom: 24 }}>
          <Image
            source={require('@/assets/images/menunggu.png')}
            style={{ width: 200, height: 200, resizeMode: 'contain' }}
          />
          <Text style={{ fontSize: 24, fontWeight: '700', marginTop: 16, textAlign: 'center' }}>
            Tunggu lho...
          </Text>
          <Text style={{ fontSize: 16, fontWeight: '600', textAlign: 'center' }}>
            Pesanan Kamu lagi diproses
          </Text>
          <Text style={{ fontSize: 13, color: '#888', textAlign: 'center', marginTop: 6 }}>
            Tunggu aja depan rumah nanti juga sampe kok
          </Text>
        </View>

        <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 16 }}>Pesanan Kamu</Text>

        {orderItems.map((item) => (
          <View key={item.id} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 }}>
            <Text style={{ fontSize: 14, color: '#333' }}>{item.label}</Text>
            <Text style={{ fontSize: 14, color: '#333' }}>{item.harga}</Text>
          </View>
        ))}

        <View style={{ borderTopWidth: 1, borderColor: '#e4e4e4', marginVertical: 8 }} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 15, fontWeight: '700' }}>Total Biaya</Text>
          <Text style={{ fontSize: 15, fontWeight: '700' }}>Rp 37.000</Text>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  )
}