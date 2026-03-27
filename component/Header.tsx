import { Link } from "expo-router";
import { View } from "react-native";
export default function Header() {
  return (
    <View>
      <Link href={"./profile/post"}>Post</Link>
      <Link href={"./repost"}>Repost</Link>
    </View>
  );
}
