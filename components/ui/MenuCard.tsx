import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { ShoppingCart } from 'lucide-react-native'
import { router } from 'expo-router'
import { useCart } from '@/context/CartContext'

export default function MenuCard({ image, title, desc, price, email }: any) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    const hargaAngka = parseInt(String(price).replace('Rp ', '').replace(/\./g, ''))
    addToCart({
      id: String(title),
      image: String(image),
      title: String(title),
      price: String(price),
      qty: 1,
      totalHarga: hargaAngka,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <TouchableOpacity
      onPress={() => router.push({
        pathname: '/detail',
        params: { image, title, desc, price, email }
      })}
      style={{
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e4e4e4',
        overflow: 'hidden',
      }}
    >
      <Image source={{ uri: image }} style={{ width: '100%', height: 120 }} resizeMode="cover" />
      <View style={{ padding: 10, gap: 4 }}>
        <Text style={{ fontSize: 14, fontWeight: '600' }}>{title}</Text>
        <Text numberOfLines={2} ellipsizeMode="tail" style={{ fontSize: 12, color: '#888' }}>{desc}</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#4CAF50' }}>{price}</Text>
          <TouchableOpacity
            onPress={(e) => { e.stopPropagation(); handleAddToCart() }}
            style={{ backgroundColor: added ? '#888' : '#4CAF50', padding: 6, borderRadius: 8 }}
          >
            <ShoppingCart size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  )
}