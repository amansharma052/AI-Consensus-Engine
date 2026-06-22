#  AI Consensus Engine

An AI-powered consensus engine built with **LangGraph**, where multiple AI models solve the same problem and a judge model evaluates their responses to determine the best answer.

## ✨ Features

- 📝 Accepts a user problem as input.
- 🤖 Sends the same problem to multiple AI models simultaneously.
- ⚖️ Uses a Judge AI model to compare responses.
- 📊 Scores each response based on quality and relevance.
- ✅ Returns the highest-scoring answer.
- 🔄 Built using LangGraph workflow orchestration.

##  Tech Stack

- TypeScript
- Node.js
- Express.js
- LangGraph
- LangChain
- OpenAI API
- React
- Tailwind CSS

##  Workflow

1. The user submits a problem or question.
2. The same input is sent **simultaneously** to two AI models.
3. Both models independently generate their responses.
4. A Judge AI model compares both responses.
5. The Judge assigns scores based on quality, accuracy, and relevance.
6. The best response, along with its score, is returned to the user.

### Workflow Diagram

```text
                 User
                   │
                   ▼
          Enter a Problem
                   │
         ┌─────────┴─────────┐
         ▼                   ▼
   AI Model 1          AI Model 2
         │                   │
         └─────────┬─────────┘
                   ▼
            Judge AI Model
         (Compare & Score)
                   │
                   ▼
     Best Response + Final Score
```

## 📂 Project Structure

```
AI-Consensus-Engine/
│── backend/
│   ├── ai/
│   ├── routes/
│   ├── controllers/
│   ├── app.ts
│   └── server.ts
│
│── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── App.tsx
│
└── README.md
```

## 🎯 Future Improvements

- Support additional AI models.
- Add response streaming.
- Compare latency and token usage.
- Store conversation history.
- User authentication.
- Side-by-side response visualization.
- Multi-judge evaluation for more reliable consensus.

## 👨‍💻 Author

**Aman Sharma**

If you found this project useful, consider giving it a ⭐.
