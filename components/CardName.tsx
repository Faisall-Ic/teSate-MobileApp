import React from "react";
import { View, Text, Image } from "react-native";
import ButtonPrimary from "./ButtonPrimary";

export default function CardName({ image, title, desc}:any) {
  return (
    <View style={{ width:240, margin:'auto', backgroundColor: "#fff", padding: 10, borderRadius: 10 }}>
      <Image
        source={{ uri: image }}
        style={{ margin:'auto', width: 150, height: 150, borderRadius: 8 }}
      />
      <Text style={{ fontWeight: "bold", fontSize: 16, marginTop: 8 }}>
        {title}
      </Text>
      <Text style={{ fontSize: 14, marginTop: 4, marginBottom:6}}>
        {desc}
      </Text>
      <ButtonPrimary title='Submit' color='blue'/>
    </View>
  );
}