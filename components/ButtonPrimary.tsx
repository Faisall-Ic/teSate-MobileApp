import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

export default function ButtonPrimary({ title, color } :any) {
  return (
    <View>
        <TouchableOpacity style={{width:76, borderRadius:8, paddingVertical:8, paddingHorizontal: 12, backgroundColor: color }}>
           <Text style={{color:'#FFFF', textAlign:'center'}}>{title}</Text>
        </TouchableOpacity>
    </View>
  )
}