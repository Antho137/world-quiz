import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from "./components/Layout";
import Quiz from './pages/Quiz';
import StartQuiz from './pages/StartQuiz';

function App() {

  return (
    <BrowserRouter basename="/world-quiz/">      
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<StartQuiz />} />
          <Route path="/quiz" element={<Quiz />} />
        </Route>
      </Routes>
    </BrowserRouter>    
  )
}

export default App;
