import First from "@/components/first";
import { View } from "react-native";
import { Provider } from "react-redux";
import { store } from "../state/store";

export default function Index() {
  return (
    <Provider store={store}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <First />
      </View>
    </Provider>
  );
}
