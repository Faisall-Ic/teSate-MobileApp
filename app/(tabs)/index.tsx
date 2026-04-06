import { View, Text, TextInput, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Search } from 'lucide-react-native'
import { useLocalSearchParams, router } from 'expo-router'
import MenuCard from '@/components/ui/MenuCard'

const kategori = ['Rekomendasi', 'Makanan', 'Minuman']

export default function BerandaScreen() {
  const { email } = useLocalSearchParams()
  const [aktif, setAktif] = useState('Rekomendasi')
  const [menus, setMenus] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchMenus()
  }, [])

  const fetchMenus = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch('https://dummyjson.com/products')
      if (!response.ok) throw new Error('Gagal mengambil data menu')
      const data = await response.json()
      setMenus(data.products)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingTop:10 }}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ paddingHorizontal: 20 }}>

        <View style={{ alignItems: 'center', marginBottom: 4 }}>
          <Text style={{ fontSize: 13, color: '#888' }}>Bambu Apus, Jakarta Timur</Text>
        </View>

        <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 16 }}>Sore, Mang Saswi</Text>

        <View style={{
          flexDirection: 'row', alignItems: 'center',
          borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 10,
          paddingHorizontal: 12, paddingVertical: 10, marginBottom: 16
        }}>
          <Search size={16} color="#aaa" />
          <TextInput
            placeholder="Cari Kesukaan kamu!"
            style={{ marginLeft: 8, flex: 1, fontSize: 14 }}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {kategori.map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setAktif(item)}
                style={{
                  paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
                  backgroundColor: aktif === item ? '#4CAF50' : '#fff',
                  borderWidth: aktif === item ? 0 : 1,
                  borderColor: '#e4e4e4',
                }}
              >
                <Text style={{ color: aktif === item ? '#fff' : '#333', fontSize: 13, fontWeight: '600' }}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {loading && (
          <View style={{ marginTop: 40, alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#4CAF50" />
            <Text style={{ marginTop: 12, color: '#888', fontSize: 14 }}>Lagi ngambil menu...</Text>
          </View>
        )}

        {error && (
          <View style={{ marginTop: 40, alignItems: 'center', gap: 12 }}>
            <Text style={{ color: 'red', fontSize: 14, textAlign: 'center' }}>{error}</Text>
            <TouchableOpacity
              onPress={fetchMenus}
              style={{ backgroundColor: '#4CAF50', paddingHorizontal: 24, paddingVertical: 10, borderRadius: 10 }}
            >
              <Text style={{ color: '#fff', fontWeight: '600' }}>Coba Lagi</Text>
            </TouchableOpacity>
          </View>
        )}

        {!loading && !error && (
          <View style={{ gap: 12 }}>
            {Array.from({ length: Math.ceil(menus.length / 2) }, (_, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 12 }}>
                {menus.slice(i * 2, i * 2 + 2).map((item) => (
                  <MenuCard
                    key={item.id}
                    image={item.thumbnail}
                    title={item.title}
                    desc={item.description}
                    price={`Rp ${(item.price * 16000).toLocaleString('id-ID')}`}
                    email={email}
                  />
                ))}
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  )
}