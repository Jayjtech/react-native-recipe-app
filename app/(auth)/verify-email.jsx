import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Image,
  TextInput,
  Touchable,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useSignUp } from "@clerk/clerk-expo";
import { authStyles } from "@/assets/styles/auth.styles";
import { useState } from "react";
import { COLORS } from "@/constants/colors";

const VerifyEmailScreen = ({ email, setPendingVerification }) => {
  const [verificationCode, setVerificationCode] = useState("");
  const [loading, setLoading] = useState(false);
  const { signUp, isLoaded, setActive } = useSignUp();

  const handleVerification = async () => {
    if (!isLoaded) return;
    if (!verificationCode) {
      Alert.alert("Error", "Verification code is required");
      return;
    }

    setLoading(true);
    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code: verificationCode,
      });
      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
      } else {
        Alert.alert("Error", "Verification failed. Please try again.");
        console.error(JSON.stringify(signUpAttempt), null, 2);
      }
    } catch (err) {
      Alert.alert("Error", err?.errors?.[0]?.message || "Something went wrong");
      console.log(JSON.stringify(err, null, 2));
    } finally {
      setLoading(false);
    }
  };
  return (
    <View style={authStyles.container}>
      <KeyboardAvoidingView
        style={authStyles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={authStyles.scrollContent}
        >
          <View style={authStyles.imageContainer}>
            <Image
              source={require("../../assets/images/i3.png")}
              style={authStyles.image}
              contentFit="contain"
            />
          </View>
          <Text style={authStyles.title}>Verify Your Email</Text>
          <Text style={authStyles.subtitle}>
            We've sent a verification code to {email}
          </Text>
          {/* Form field */}
          <View style={authStyles.inputContainer}>
            <TextInput
              editable={!loading}
              value={verificationCode}
              onChangeText={setVerificationCode}
              style={authStyles.textInput}
              placeholder="Enter Verification Code"
              placeholderTextColor={COLORS.textLight}
              keyboardType="number-pad"
              autoCapitalize="none"
            />
          </View>

          {/* Button */}
          <TouchableOpacity
            style={[
              authStyles.authButton,
              loading && authStyles.buttonDisabled,
            ]}
            onPress={handleVerification}
            disabled={loading}
          >
            <Text style={authStyles.buttonText}>
              {loading ? "Verifying..." : "Verify Email"}
            </Text>
          </TouchableOpacity>

          {/* Already have an account */}
          <TouchableOpacity
            style={authStyles.linkContainer}
            onPress={() => setPendingVerification(false)}
          >
            <Text style={authStyles.linkText}>
              <Text style={{ color: COLORS.primary, fontWeight: "600" }}>
                Back to Sign Up
              </Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default VerifyEmailScreen;
