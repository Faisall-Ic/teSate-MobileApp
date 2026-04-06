import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ArrowLeft, Clock } from 'lucide-react-native'
import { router, useLocalSearchParams } from 'expo-router'
import AppButton from '@/components/ui/AppButton'
import { useCart } from '@/context/CartContext'

export default function DetailScreen() {
  const { image, title, desc, price, email } = useLocalSearchParams()
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)
  const [totalHarga, setTotalHarga] = useState(0)
  const [addedToCart, setAddedToCart] = useState(false)

  const hargaAngka = parseInt(String(price).replace('Rp ', '').replace(/\./g, ''))

  useEffect(() => {
    setTotalHarga(hargaAngka * qty)
  }, [qty])

  const handleKurang = () => { if (qty > 1) setQty(qty - 1) }
  const handleTambah = () => setQty(qty + 1)

  const handleAddToCart = () => {
    addToCart({
      id: String(title),
      image: String(image),
      title: String(title),
      price: String(price),
      qty,
      totalHarga,
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <Image source={{ uri: image as string }} style={{ width: '100%', height: 280 }} resizeMode="cover" />

        <View style={{ paddingHorizontal: 24, paddingTop: 24, gap: 10 }}>
          <Text style={{ fontSize: 24, fontWeight: '700' }}>{title}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Clock size={14} color="#888" />
            <Text style={{ fontSize: 13, color: '#888' }}>26 mins</Text>
          </View>

          <Text style={{ fontSize: 14, color: '#555', lineHeight: 22, marginTop: 4 }}>{desc}</Text>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
            <View style={{ gap: 4 }}>
              <View style={{ backgroundColor: '#4CAF50', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 }}>
                <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>{price}</Text>
              </View>
              <Text style={{ fontSize: 12, color: '#888' }}>
                Total: Rp {totalHarga.toLocaleString('id-ID')}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <TouchableOpacity
                onPress={handleKurang}
                style={{ backgroundColor: '#4CAF50', width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }}
              >
                <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>-</Text>
              </TouchableOpacity>
              <Text style={{ fontSize: 16, fontWeight: '600' }}>{qty}</Text>
              <TouchableOpacity
                onPress={handleTambah}
                style={{ backgroundColor: '#4CAF50', width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }}
              >
                <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
            <AppButton
              title={addedToCart ? 'Ditambahkan!' : 'Add to Cart'}
              color={addedToCart ? '#888' : '#222'}
              onPress={handleAddToCart}
            />
            <AppButton
              title="Pesan Sekarang!"
              color="#4CAF50"
              onPress={() => router.push({
                pathname: '/struk',
                params: { title, price, qty: String(qty), totalHarga: String(totalHarga), email }
              })}
            />
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity
        onPress={() => router.back()}
        style={{ position: 'absolute', top: 48, left: 20, backgroundColor: '#fff', padding: 8, borderRadius: 20 }}
      >
        <ArrowLeft size={20} color="#000" />
      </TouchableOpacity>
    </SafeAreaView>
  )
}