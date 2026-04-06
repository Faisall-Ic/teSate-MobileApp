import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ArrowLeft, Search } from 'lucide-react-native'
import { router, useLocalSearchParams } from 'expo-router'
import AppButton from '@/components/ui/AppButton'

export default function StrukScreen() {
  const { title, price, qty, totalHarga, email } = useLocalSearchParams()

  const biayaAplikasi = 2000
  const biayaAntar = 5000
  const grandTotal = parseInt(String(totalHarga)) + biayaAplikasi + biayaAntar

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 12 }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color="#000" />
        </TouchableOpacity>
        <Search size={22} color="#000" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ paddingHorizontal: 24 }}>

        <Text style={{ fontSize: 26, fontWeight: '700', marginBottom: 20 }}>Pesanan Kamu</Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 }}>
          <Text style={{ fontSize: 14, color: '#333' }}>{qty}x {title}</Text>
          <Text style={{ fontSize: 14, color: '#333' }}>Rp {parseInt(String(totalHarga)).toLocaleString('id-ID')}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 }}>
          <Text style={{ fontSize: 14, color: '#333' }}>Biaya Aplikasi</Text>
          <Text style={{ fontSize: 14, color: '#333' }}>Rp {biayaAplikasi.toLocaleString('id-ID')}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 }}>
          <Text style={{ fontSize: 14, color: '#333' }}>Biaya Pesan Antar</Text>
          <Text style={{ fontSize: 14, color: '#333' }}>Rp {biayaAntar.toLocaleString('id-ID')}</Text>
        </View>

        <View style={{ borderTopWidth: 1, borderColor: '#e4e4e4', marginVertical: 8 }} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
          <Text style={{ fontSize: 15, fontWeight: '700' }}>Total Biaya</Text>
          <Text style={{ fontSize: 15, fontWeight: '700' }}>Rp {grandTotal.toLocaleString('id-ID')}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
          <Text style={{ fontSize: 13, color: '#888' }}>Estimasi Waktu Antar</Text>
          <Text style={{ fontSize: 13, color: '#888' }}>30-35 mins</Text>
        </View>

        <View style={{ gap: 12 }}>
          <AppButton title="Bayar Cash aja" color="#222" onPress={() => router.push({ pathname: '/menunggu', params: { email } })} />
          <AppButton title="Pake Ovo" color="#6B2FD9" onPress={() => router.push({ pathname: '/menunggu', params: { email } })} />
          <AppButton title="Pake Qris" color="#D91A5A" onPress={() => router.push({ pathname: '/menunggu', params: { email } })} />
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  )
}