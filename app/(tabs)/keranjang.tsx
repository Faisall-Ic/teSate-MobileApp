import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ArrowLeft, Trash2 } from 'lucide-react-native'
import { router } from 'expo-router'
import TextKosong from '@/components/ui/TextKosong'
import AppButton from '@/components/ui/AppButton'
import { useCart } from '@/context/CartContext'

export default function KeranjangScreen() {
  const { cart, removeFromCart } = useCart()
  const isEmpty = cart.length === 0
  const grandTotal = cart.reduce((acc, item) => acc + item.totalHarga, 0)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 12, backgroundColor: '#f5f5f5' }}>
        <TouchableOpacity onPress={() => router.back()} style={{ position: 'absolute', left: 24 }}>
          <ArrowLeft size={22} color="#000" />
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: '600' }}>Keranjang</Text>
      </View>

      {isEmpty ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24, gap: 24 }}>
          <TextKosong
            image={require('@/assets/images/menunggu.png')}
            title="Kamu Belom Pesan loh"
            desc="Yuk Pesan dulu"
          />
          <View style={{ width: '100%', marginBottom:38 }}>
            <AppButton title="Pesan Sekarang!" color="#4CAF50" onPress={() => router.push('/(tabs)')} />
          </View>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} style={{ paddingHorizontal: 24, paddingTop: 8 }}>
          {cart.map((item) => (
            <View
              key={item.id}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 12 }}
            >
              <Image source={{ uri: item.image }} style={{ width: 70, height: 70, borderRadius: 8 }} resizeMode="cover" />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={{ fontSize: 14, fontWeight: '600' }} numberOfLines={1}>{item.title}</Text>
                <Text style={{ fontSize: 13, color: '#4CAF50', fontWeight: '600' }}>{item.price}</Text>
                <Text style={{ fontSize: 12, color: '#888' }}>x{item.qty} — Total: Rp {item.totalHarga.toLocaleString('id-ID')}</Text>
              </View>
              <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                <Trash2 size={20} color="red" />
              </TouchableOpacity>
            </View>
          ))}

          <View style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, marginTop: 4, gap: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 15, fontWeight: '700' }}>Total Belanja</Text>
              <Text style={{ fontSize: 15, fontWeight: '700', color: '#4CAF50' }}>
                Rp {grandTotal.toLocaleString('id-ID')}
              </Text>
            </View>
            <AppButton
              title="Checkout"
              color="#4CAF50"
              onPress={() => router.push({
                pathname: '/struk',
                params: { totalHarga: String(grandTotal) }
              })}
            />
          </View>

          <View style={{ height: 32 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  )
}