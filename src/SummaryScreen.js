import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, StatusBar } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const SummaryScreen = ({ route }) => {
  const navigation = useNavigation();
  const { quizHistory } = route.params;

  return (
     <SafeAreaView style={styles.container}>
            <StatusBar barStyle='light-content' backgroundColor={'white'} hidden={false} translucent={false}
              networkActivityIndicatorVisible={true} />
    {/* <View style={styles.container}> */}
      <Text style={styles.title}>Quiz Summary</Text>
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false} contentContainerStyle={{}} keyboardShouldPersistTaps='handled'>
                <View style={{alignItems:'center', justifyContent:'center', }}>
                    {/* <View style={[styles.container, {justifyContent:'center', alignSelf:'center'}]}> */}

      <FlatList
        data={quizHistory}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={[styles.row, item.isCorrect ? styles.correct : styles.incorrect]}>
            <Text style={styles.text}>{item.question}</Text>
            <Text style={styles.text}>Your Answer: {item.userAnswer}</Text>
            <Text style={styles.text}>Correct Answer: {item.correctAnswer}</Text>
          </View>
        )}
      />
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("QuizScreen")}>
        <Text style={styles.buttonText}>Play Again</Text>
      </TouchableOpacity>
    </View>
    </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0F24", padding: 20 },
  title: { color: "#fff", fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  row: { padding: 10, marginBottom: 10, borderRadius: 8 ,width:350,top:12 },
  correct: { backgroundColor: "#28A745" , width:330},
  incorrect: { backgroundColor: "#DC3545", width:330},
  text: { color: "#fff", fontSize: 16 , marginLeft:10},
  button: { backgroundColor: "#FFD700", padding: 15, borderRadius: 8, marginTop: 20, marginBottom:20 },
  buttonText: { color: "#000", fontSize: 18, fontWeight: "bold", textAlign: "center" },
});

export default SummaryScreen;
