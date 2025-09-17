import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido a la tienda</Text>
      <Button title="+" onPress={() => navigation.navigate("Form")} />
    </View>
  );
}

const styles = StyleSheet.create({
container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center" 
},
title: { 
    fontSize: 22, 
    marginBottom: 20 
},
});
