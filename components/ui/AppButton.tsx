import { TouchableOpacity, Text } from 'react-native'
import React from 'react'

export default function AppButton({ title, color, onPress }:any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: color || '#4CAF50',
        paddingVertical: 16,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal:14
      }}
    >
      <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
        {title}
      </Text>
    </TouchableOpacity>
  )
}