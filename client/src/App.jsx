import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Questionnaire from './pages/Questionnaire';
import Analysis from './pages/Analysis';
import Routine from './pages/Routine';

function App() {
    return (
        <Router>
            <div className="min-h-screen">
                <Navbar />
                <main className="container mx-auto px-4 py-4">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/questionnaire" element={<Questionnaire />} />
                        <Route path="/analysis" element={<Analysis />} />
                        <Route path="/routine" element={<Routine />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
