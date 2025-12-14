import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import Input from "@/components/Input";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { AtIcon, LockIcon, UserIcon } from "phosphor-react-native";
import React, { useRef } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";

const RegisterPage = () => {
  const nameRef = useRef("");
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const [isLoading, setIsLoading] = React.useState(false);

  const router = useRouter();

  const handleSubmit = () => {
    if(!nameRef.current || !emailRef.current || !passwordRef.current){
       Alert.alert('Sign Up', 'Please fill all the fields');
        return;
    }
    // Handle form submission logic here
  };
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScreenWrapper showPattern={true} style={styles.container}>
        <View style={styles.header}>
          <BackButton iconSize={28} />
          <Typo size={17} color={colors.white}>
            Need some help?
          </Typo>
        </View>
        <View style={styles.content}>
          <ScrollView
            contentContainerStyle={styles.form}
            showsVerticalScrollIndicator={false}
          >
            <View style={{ gap: spacingY._10, marginBottom: spacingY._15 }}>
              <Typo size={28} fontWeight={"600"}>
                Getting Started
              </Typo>
              <Typo color={colors.neutral600}>
                Create an account to continue
              </Typo>
            </View>
            <Input
              placeholder="Enter your name"
              onChangeText={(value) => (nameRef.current = value)}
              icon={
                <UserIcon size={verticalScale(26)} color={colors.neutral600} />
              }
            />
            <Input
              placeholder="Enter your email"
              onChangeText={(value) => (emailRef.current = value)}
              icon={
                <AtIcon size={verticalScale(26)} color={colors.neutral600} />
              }
            />
            <Input
              placeholder="Enter your password"
              secureTextEntry
              onChangeText={(value) => (passwordRef.current = value)}
              icon={
                <LockIcon size={verticalScale(26)} color={colors.neutral600} />
              }
            />

            <View style={{ marginTop: spacingY._25, gap: spacingY._15 }}>
              <Button loading={isLoading} onPress={handleSubmit}>
                <Typo size={20} fontWeight={"bold"} color={colors.black}>
                  Sign Up
                </Typo>
              </Button>
            </View>
            <View style={styles.footer}>
              <Typo color={colors.neutral600}>Already have an account?</Typo>
              <Pressable onPress={() => router.push("/(auth)/login")}>
                <Typo fontWeight={"bold"} color={colors.primary}>
                  Login
                </Typo>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </ScreenWrapper>
    </KeyboardAvoidingView>
  );
};

export default RegisterPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  header: {
    paddingHorizontal: spacingX._20,
    paddingTop: spacingY._15,
    paddingBottom: spacingY._25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  content: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: radius._50,
    borderTopRightRadius: radius._50,
    borderCurve: "continuous",
    paddingHorizontal: spacingY._20,
    paddingTop: spacingY._20,
  },
  form: {
    gap: spacingY._15,
    marginTop: spacingY._20,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
});
