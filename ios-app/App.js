import React, { useState } from "react";
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from "react-native";

const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxEmbL8co7DTKuRn2il1iQ5-0j9m3JEOq_5zhJx0x4iuQYozeOkHrbdXknvS01VqsM36A/exec";

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [employee, setEmployee] = useState(null);

  async function signIn() {
    if (!username.trim() || !password.trim()) {
      Alert.alert("Required", "Please enter your username and password.");
      return;
    }
    setLoading(true);
    try {
      const url = WEB_APP_URL + "?username=" + encodeURIComponent(username.trim()) + "&password=" + encodeURIComponent(password.trim());
      const response = await fetch(url);
      if (!response.ok) throw new Error("HRMS server unavailable");
      const data = await response.json();
      if (data.status === "success") {
        setEmployee({
          empId: String(data.empId || ""),
          empName: String(data.empName || ""),
          department: String(data.department || ""),
          designation: String(data.designation || ""),
          role: String(data.role || "")
        });
        setPassword("");
      } else {
        Alert.alert("Sign-in failed", "Invalid username or password.");
      }
    } catch (error) {
      Alert.alert("Connection error", "Unable to connect to HRMS. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  function openComingSoon(feature) {
    Alert.alert(feature, "This section will be connected to the existing HRMS in the next development stage.");
  }

  function signOut() {
    setEmployee(null);
    setUsername("");
    setPassword("");
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#123b28" />
      {!employee ? (
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View style={styles.hero}>
            <View style={styles.logoMark}><Text style={styles.logoLetters}>GP</Text></View>
            <Text style={styles.brand}>GREENPACK</Text>
            <Text style={styles.brandSub}>INDUSTRIES</Text>
            <Text style={styles.heroCaption}>HUMAN RESOURCE MANAGEMENT</Text>
          </View>
          <ScrollView contentContainerStyle={styles.loginArea} keyboardShouldPersistTaps="handled">
            <View style={styles.loginCard}>
              <Text style={styles.welcome}>Welcome</Text>
              <Text style={styles.loginTitle}>Employee Sign In</Text>
              <Text style={styles.helper}>Use your existing HRMS login details.</Text>
              <Text style={styles.label}>USERNAME</Text>
              <TextInput value={username} onChangeText={setUsername} placeholder="Enter username" placeholderTextColor="#8a978f" autoCapitalize="none" autoCorrect={false} style={styles.input} returnKeyType="next" />
              <Text style={styles.label}>PASSWORD</Text>
              <TextInput value={password} onChangeText={setPassword} placeholder="Enter password" placeholderTextColor="#8a978f" secureTextEntry={!showPassword} autoCapitalize="none" style={styles.input} returnKeyType="done" onSubmitEditing={signIn} />
              <Pressable accessibilityRole="button" onPress={() => setShowPassword(!showPassword)} style={styles.showPassword}>
                <View style={[styles.check, showPassword && styles.checkOn]}>{showPassword ? <Text style={styles.checkTick}>✓</Text> : null}</View>
                <Text style={styles.showPasswordText}>Show password</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={signIn} disabled={loading} style={({pressed}) => [styles.signInButton, pressed && !loading && styles.buttonPressed, loading && styles.buttonDisabled]}>
                {loading ? <ActivityIndicator color="#ffffff" /> : <Text style={styles.signInText}>SIGN IN</Text>}
              </Pressable>
              <Text style={styles.footer}>© 2026 Greenpack Industries</Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      ) : (
        <View style={styles.dashboard}>
          <View style={styles.dashboardHeader}>
            <Text style={styles.headerEyebrow}>GREENPACK HRMS</Text>
            <Text style={styles.dashboardTitle}>Hello, {employee.empName || "Employee"}</Text>
            <Text style={styles.employeeMeta}>{employee.empId}{employee.designation ? "  •  " + employee.designation : ""}</Text>
          </View>
          <ScrollView contentContainerStyle={styles.dashboardContent}>
            <View style={styles.profileCard}>
              <Text style={styles.profileLabel}>MY DETAILS</Text>
              <Text style={styles.profileValue}>{employee.department || "Department not available"}</Text>
              <Text style={styles.profileSub}>{employee.role || "Employee"}</Text>
            </View>
            <Text style={styles.sectionTitle}>HRMS SERVICES</Text>
            <View style={styles.tiles}>
              {["Attendance", "Leave", "Payslip", "My Profile"].map(item => (
                <Pressable key={item} onPress={() => openComingSoon(item)} style={({pressed}) => [styles.tile, pressed && styles.tilePressed]}>
                  <View style={styles.tileIcon}><Text style={styles.tileInitial}>{item.charAt(0)}</Text></View>
                  <Text style={styles.tileText}>{item}</Text>
                  <Text style={styles.tileArrow}>›</Text>
                </Pressable>
              ))}
            </View>
            <Pressable onPress={signOut} style={styles.logoutButton}><Text style={styles.logoutText}>SIGN OUT</Text></Pressable>
          </ScrollView>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#123b28"},flex:{flex:1},
  hero:{backgroundColor:"#123b28",alignItems:"center",paddingTop:34,paddingBottom:34},
  logoMark:{width:68,height:68,borderRadius:20,backgroundColor:"#ffffff",alignItems:"center",justifyContent:"center",marginBottom:13},
  logoLetters:{color:"#17633a",fontSize:25,fontWeight:"900",letterSpacing:1},
  brand:{color:"#ffffff",fontSize:23,fontWeight:"800",letterSpacing:2},
  brandSub:{color:"#b8e4c8",fontSize:11,fontWeight:"700",letterSpacing:4,marginTop:2},
  heroCaption:{color:"#d6e9dc",fontSize:9,letterSpacing:1.3,marginTop:15},
  loginArea:{flexGrow:1,backgroundColor:"#f2f6f3",borderTopLeftRadius:28,borderTopRightRadius:28,padding:22,justifyContent:"center"},
  loginCard:{backgroundColor:"#ffffff",borderRadius:20,padding:22,shadowColor:"#0b2819",shadowOpacity:0.08,shadowRadius:16,shadowOffset:{width:0,height:6},elevation:3},
  welcome:{color:"#267349",fontSize:13,fontWeight:"700"},loginTitle:{color:"#173b29",fontSize:23,fontWeight:"800",marginTop:4},
  helper:{color:"#6f7d74",fontSize:12,marginTop:6,marginBottom:24},
  label:{color:"#395647",fontSize:10,fontWeight:"800",letterSpacing:1,marginBottom:8,marginTop:13},
  input:{borderWidth:1,borderColor:"#dce7df",borderRadius:11,backgroundColor:"#fbfdfb",color:"#173b29",paddingHorizontal:14,paddingVertical:14,fontSize:15},
  showPassword:{flexDirection:"row",alignItems:"center",marginTop:14,alignSelf:"flex-start"},
  check:{width:18,height:18,borderWidth:1,borderColor:"#8ca697",borderRadius:4,marginRight:8,alignItems:"center",justifyContent:"center"},
  checkOn:{backgroundColor:"#17633a",borderColor:"#17633a"},checkTick:{color:"#ffffff",fontSize:12,fontWeight:"800"},
  showPasswordText:{color:"#50675a",fontSize:12},
  signInButton:{backgroundColor:"#17633a",borderRadius:11,paddingVertical:16,alignItems:"center",marginTop:23},
  buttonPressed:{opacity:0.85},buttonDisabled:{opacity:0.7},
  signInText:{color:"#ffffff",fontSize:13,fontWeight:"800",letterSpacing:1.2},
  footer:{color:"#9aa69e",textAlign:"center",fontSize:10,marginTop:25},
  dashboard:{flex:1,backgroundColor:"#f2f6f3"},
  dashboardHeader:{backgroundColor:"#123b28",paddingHorizontal:23,paddingTop:38,paddingBottom:28},
  headerEyebrow:{color:"#a8d8b9",fontSize:10,fontWeight:"800",letterSpacing:1.5},
  dashboardTitle:{color:"#ffffff",fontSize:23,fontWeight:"800",marginTop:12},
  employeeMeta:{color:"#d6e9dc",fontSize:12,marginTop:7},
  dashboardContent:{padding:20,paddingBottom:36},
  profileCard:{backgroundColor:"#ffffff",borderRadius:16,padding:18,marginBottom:25,borderWidth:1,borderColor:"#e2ebe5"},
  profileLabel:{color:"#7b8d82",fontSize:9,fontWeight:"800",letterSpacing:1.2},
  profileValue:{color:"#173b29",fontSize:17,fontWeight:"800",marginTop:8},
  profileSub:{color:"#63806e",fontSize:12,marginTop:4},
  sectionTitle:{color:"#315340",fontSize:11,fontWeight:"800",letterSpacing:1.2,marginBottom:12},
  tiles:{gap:11},
  tile:{flexDirection:"row",alignItems:"center",backgroundColor:"#ffffff",borderRadius:14,padding:15,borderWidth:1,borderColor:"#e2ebe5"},
  tilePressed:{opacity:0.75},
  tileIcon:{width:38,height:38,borderRadius:11,backgroundColor:"#e6f3e9",alignItems:"center",justifyContent:"center",marginRight:13},
  tileInitial:{color:"#17633a",fontSize:16,fontWeight:"800"},
  tileText:{flex:1,color:"#173b29",fontSize:14,fontWeight:"700"},
  tileArrow:{color:"#6d8a77",fontSize:25,marginTop:-3},
  logoutButton:{borderWidth:1,borderColor:"#c7d8cd",borderRadius:11,padding:14,alignItems:"center",marginTop:28},
  logoutText:{color:"#345b43",fontSize:11,fontWeight:"800",letterSpacing:1}
});
