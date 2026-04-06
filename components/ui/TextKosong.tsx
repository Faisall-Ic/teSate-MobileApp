import { View, Text, Image } from 'react-native'
import React from 'react'
import { AlertCircle } from 'lucide-react-native'

export default function TextKosong({ image, title, desc }: any) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 80, gap: 12 }}>
      {image ? (
        <Image
          source={image}
          style={{ width: 160, height: 160, resizeMode: 'contain' }}
        />
      ) : (
        <AlertCircle size={64} color="#ccc" />
      )}
      <Text style={{ fontSize: 14, color: '#888', textAlign: 'center' }}>{title}</Text>
      {desc && <Text style={{ fontSize: 13, color: '#888', textAlign: 'center' }}>{desc}</Text>}
    </View>
  )
}