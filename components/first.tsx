import { increment } from "@/state/counter/counterSlice";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import Second from "./second";

const First = () => {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>First</Text>
      <Button title="Increment" onPress={() => dispatch(increment())} />
      <Second />
    </View>
  );
};

export default First;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  text: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: "bold",
  },
});
