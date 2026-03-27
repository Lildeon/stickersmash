import Header from "@/component/Header";
import { Slot } from "expo-router";

export default function ProfileLayout() {
  return (
    <>
      <Header />
      <Slot />
    </>
  );
}
