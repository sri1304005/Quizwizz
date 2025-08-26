import React, { useState } from "react";
import axios from "axios";
import "../style/QuizGenerator.css";

const QuizGenerator = () => {
  const [topic, setTopic] = useState("");
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState("easy");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGenerateQuiz = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/quiz/generate", {
        topic,
        numQuestions,
        difficulty,
      });
      console.log("Response:", res.data);
      setQuestions(res.data.questions);
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      alert("Error generating quiz!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Create a Quiz</h2>
      <input
        type="text"
        placeholder="Enter topic (e.g., Java)"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />
      <br /><br />
      <input
        type="number"
        min="1"
        max="20"
        placeholder="Number of Questions"
        value={numQuestions}
        onChange={(e) => setNumQuestions(e.target.value)}
      />
      <br /><br />
      <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>
      <br /><br />
      <button onClick={handleGenerateQuiz} disabled={loading}>
        {loading ? "Generating..." : "Generate Quiz"}
      </button>

      {questions.length > 0 && (
        <div style={{ marginTop: "2rem" }}>
          <h3>Generated Questions:</h3>
          <ul>
            {questions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default QuizGenerator;
