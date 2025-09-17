import React from "react";
import { View, Text, FlatList, Button, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { Product } from "../type";

type Props = NativeStackScreenProps<RootStackParamList, "Products"> & {
  products: Product[];
  deleteProduct: (id: string) => void;
};

export default function ProductsScreen({ navigation, products, deleteProduct }: Props) {
  const totalFinal = products.reduce((sum, p) => sum + p.total, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Productos</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>ID: {item.id}</Text>
            <Text>Producto: {item.name}</Text>
            <Text>Costo: {item.cost.toFixed(2)}</Text>
            <Text>Cantidad: {item.quantity}</Text>
            <Text>Total: {item.total.toFixed(2)}</Text>

            <View style={styles.buttons}>
              <Button
                title="Editar"
                onPress={() => navigation.navigate("Form", { product: item })}
              />
              <Button
                title="Eliminar"
                color="red"
                onPress={() => deleteProduct(item.id)}
              />
            </View>
          </View>
        )}
      />
      <Text style={styles.total}>Total Final: {totalFinal.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, marginBottom: 20 },
  item: {
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 15,
    paddingBottom: 10,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  total: { fontSize: 20, marginTop: 20, fontWeight: "bold" },
});
