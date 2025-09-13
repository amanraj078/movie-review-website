import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import MoviesPage from "./pages/MoviesPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import ProfilePage from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import AddMoviePage from "./pages/AddMoviePage";

function App() {
    return (
        <Provider store={store}>
            <Router>
                <Navbar />
                <main className="min-h-screen bg-gray-800 text-white">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/movies" element={<MoviesPage />} />
                        <Route
                            path="/movies/:id"
                            element={<MovieDetailsPage />}
                        />
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/add-movie" element={<AddMoviePage />} />
                    </Routes>
                </main>
                <Footer />
            </Router>
        </Provider>
    );
}

export default App;
