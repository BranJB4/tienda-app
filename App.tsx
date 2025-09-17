import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./src/screens/HomeScreen";
import FormScreen from "./src/screens/FormScreen";
import ProductsScreen from "./src/screens/ProductsScreen";
import { Product } from "./src/type";

export type RootStackParamList = {
  Home: undefined;
  Form: { product?: Product } | undefined; 
  Products: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = (product: Product) => {
    setProducts((prev) => [...prev, product]);
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Form">
          {(props) => (
            <FormScreen
              {...props}
              addProduct={addProduct}
              updateProduct={updateProduct}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Products">
          {(props) => (
            <ProductsScreen
              {...props}
              products={products}
              deleteProduct={deleteProduct}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
