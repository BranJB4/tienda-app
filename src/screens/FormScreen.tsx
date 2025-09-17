import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { Product } from "../type";
import { v4 as uuidv4 } from "uuid";

type Props = NativeStackScreenProps<RootStackParamList, "Form"> & {
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
};

export default function FormScreen({ navigation, route, addProduct, updateProduct }: Props) {
  const productToEdit = route.params?.product;

  const [name, setName] = useState(productToEdit?.name || "");
  const [cost, setCost] = useState(productToEdit?.cost.toString() || "");
  const [quantity, setQuantity] = useState(productToEdit?.quantity.toString() || "");

  const validateName = (value: string) => /^Pro[-_]\d+$/.test(value);

  const handleSave = () => {
    console.log("handleSave llamado"); 

    if (!validateName(name)) {
      console.log("Falla validación de nombre:", name);
      Alert.alert("Error", "El nombre debe ser como Pro-1 o Pro_1");
      return;
    }

    const parsedCost = parseFloat(cost);
    const parsedQuantity = parseInt(quantity);

    console.log("Parsed cost:", parsedCost, "Parsed quantity:", parsedQuantity); // Depuración

    if (isNaN(parsedCost) || isNaN(parsedQuantity)) {
      console.log("Falla parsing: cost=", cost, "quantity=", quantity);
      Alert.alert("Error", "Costo y cantidad deben ser números válidos");
      return;
    }

    if (parsedCost < 0) {
      console.log("Falla validación: costo negativo:", parsedCost);
      Alert.alert("Error", "El costo no puede ser negativo");
      return;
    }

    const total = parsedCost * parsedQuantity;

    if (productToEdit) {
      updateProduct({ ...productToEdit, name, cost: parsedCost, quantity: parsedQuantity, total });
    } else {
      const newProduct: Product = {
        id: uuidv4(),
        name,
        cost: parsedCost,
        quantity: parsedQuantity,
        total,
      };
      addProduct(newProduct);
    }

    console.log("Navegando a Products"); 
    navigation.navigate("Products");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {productToEdit ? "Editar Producto" : "Nuevo Producto"}
      </Text>
      <TextInput
        placeholder="Nombre (Pro-1 o Pro_1)"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Costo (ej. 10.50)"
        keyboardType="decimal-pad"
        value={cost}
        onChangeText={setCost}
        style={styles.input}
      />
      <TextInput
        placeholder="Cantidad"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
        style={styles.input}
      />
      <Button
        title={productToEdit ? "Actualizar" : "Guardar"}
        onPress={handleSave}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});