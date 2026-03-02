import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";

export default function App() {
  const [result, setResult] = useState("");
  const [scores, setScores] = useState({
    sanguine: 0,
    melancholic: 0,
    choleric: 0,
    phlegmatic: 0,
  });

  const questions = [
    {
      question: "Як ви реагуєте на стрес?",
      answers: [
        { text: "Швидко заспокоююсь", type: "phlegmatic" },
        { text: "Сильно переживаю", type: "melancholic" },
        { text: "Активно вирішую проблему", type: "choleric" },
        { text: "Легко відволікаюсь", type: "sanguine" },
      ],
    },
    {
      question: "Як ви поводитесь у компанії?",
      answers: [
        { text: "Люблю бути в центрі уваги", type: "sanguine" },
        { text: "Тихий і спостережливий", type: "melancholic" },
        { text: "Лідер", type: "choleric" },
        { text: "Спокійний слухач", type: "phlegmatic" },
      ],
    },
    {
      question: "Ваша робота виконується...",
      answers: [
        { text: "Швидко, але іноді неуважно", type: "sanguine" },
        { text: "Повільно, але якісно", type: "melancholic" },
        { text: "Рішуче та наполегливо", type: "choleric" },
        { text: "Стабільно та рівномірно", type: "phlegmatic" },
      ],
    },
  ];

  const startQuiz = () => {
  const newScores = {
    sanguine: 0,
    melancholic: 0,
    choleric: 0,
    phlegmatic: 0,
  };

  askQuestion(0, newScores);
};

const askQuestion = (index, currentScores) => {
  if (index >= questions.length) {
    calculateResult(currentScores);
    return;
  }

  const currentQuestion = questions[index];

  Alert.alert(
    currentQuestion.question,
    "",
    currentQuestion.answers.map((answer) => ({
      text: answer.text,
      onPress: () => {
        currentScores[answer.type]++;
        askQuestion(index + 1, currentScores);
      },
    }))
  );
};

const calculateResult = (scores) => {
  const maxType = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b
  );

  const types = {
    sanguine: "Сангвінік",
    melancholic: "Меланхолік",
    choleric: "Холерик",
    phlegmatic: "Флегматик",
  };

  setResult(`Ваш темперамент: ${types[maxType]}`);
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Тест на темперамент</Text>
      <Button title="Старт" onPress={startQuiz} />
  
      {result !== "" && <Text style={styles.result}>{result}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
  },
});


