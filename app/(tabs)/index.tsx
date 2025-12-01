import { useTheme } from "@/hooks/useTheme";
import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {

  const { toggleDarkMode } = useTheme();

  return (
    <View
      style={styles.screen}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Link href={'/settings'} >about page</Link>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>toggle theme</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#ff6',
  }
})
