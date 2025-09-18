import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Third from "./third";

const Second = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Second</Text>
      <Third />
    </View>
  );
};

export default Second;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
