import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ArrowLeft } from 'lucide-react-native'
import { router } from 'expo-router'
import { TouchableOpacity } from 'react-native'
import TextKosong from '@/components/ui/TextKosong'

export default function InformasiScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>

      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 12 }}>
        <TouchableOpacity onPress={() => router.back()} style={{ position: 'absolute', left: 24 }}>
          <ArrowLeft size={22} color="#000" />
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: '600' }}>Informasi</Text>
      </View>

      <TextKosong
        title="Belum ada Informasi Bang"
      />

    </SafeAreaView>
  )
}