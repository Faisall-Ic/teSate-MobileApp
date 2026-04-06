import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Settings } from 'lucide-react-native'
import { router } from 'expo-router'
import MenuCardAdmin from '@/components/ui/MenuCardAdmin'

export default function AdminScreen() {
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
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>

      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 12 }}>
        <Text style={{ fontSize: 20, fontWeight: '700' }}>Dashboard Admin</Text>
        <TouchableOpacity onPress={() => router.push('/login')}>
          <Settings size={22} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Loading */}
      {loading && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={{ marginTop: 12, color: '#888', fontSize: 14 }}>Lagi ngambil data...</Text>
        </View>
      )}

      {/* Error */}
      {error && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <Text style={{ color: 'red', fontSize: 14, textAlign: 'center' }}>{error}</Text>
          <TouchableOpacity
            onPress={fetchMenus}
            style={{ backgroundColor: '#4CAF50', paddingHorizontal: 24, paddingVertical: 10, borderRadius: 10 }}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Grid Menu */}
      {!loading && !error && (
        <ScrollView showsVerticalScrollIndicator={false} style={{ paddingHorizontal: 20 }}>
          <View style={{ gap: 12 }}>
            {Array.from({ length: Math.ceil(menus.length / 2) }, (_, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 12 }}>
                {menus.slice(i * 2, i * 2 + 2).map((item) => (
                  <MenuCardAdmin
                    key={item.id}
                    image={item.thumbnail}
                    title={item.title}
                    desc={item.description}
                    price={`Rp ${(item.price * 16000).toLocaleString('id-ID')}`}
                  />
                ))}
              </View>
            ))}
          </View>
          <View style={{ height: 32 }} />
        </ScrollView>
      )}

      {/* Tombol Tambah Menu */}
      <TouchableOpacity
        onPress={() => router.push('/admin/tambah')}
        style={{
          position: 'absolute', bottom: 24, right: 24,
          backgroundColor: '#4CAF50', width: 52, height: 52,
          borderRadius: 26, alignItems: 'center', justifyContent: 'center',
          elevation: 4
        }}
      >
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: '700' }}>+</Text>
      </TouchableOpacity>

    </SafeAreaView>
  )
}