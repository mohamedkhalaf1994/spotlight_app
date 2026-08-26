import { Pressable, Text, TouchableOpacity, View} from "react-native";
import { styles } from "../../../styles/auth.styles";
import { Link } from "expo-router";
import { Image } from "expo-image";
export default function Index() {
  return (
    
      <View style={styles.container}>

        <Link href={"/notifications"}>go to Notifications page</Link>
      </View>
    
  );
}

