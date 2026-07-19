import { useEffect, useMemo, useState } from "react";
import "./app.css";
import Header from "./componentes/header";
import SearchBar from "./componentes/searchBar";
import CourseList from "./componentes/courseList";
import { getCourses } from "./services/courseService";
import { useLocalStorage } from "./hooks/useLocalStorage";
function App() {
 const [courses, setCourses] = useState([]);
 const [searchTerm, setSearchTerm] = useState("");
 const [favorites, setFavorites] = useLocalStorage("favoriteCourses",
[]);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState("");
 const loadCourses = async () => {
 try {
 setLoading(true);
 setError("");
 const data = await getCourses();
 setCourses(data);
 } catch (error) {
 setError(error.message || "Ocurrió un error inesperado.");
 } finally {
 setLoading(false);
 }
 };
 useEffect(() => {
 loadCourses();
 }, []);
 const filteredCourses = useMemo(() => {
 const normalizedSearch = searchTerm.toLowerCase().trim();
 return courses.filter((course) =>
 course.title.toLowerCase().includes(normalizedSearch)
 );
 }, [courses, searchTerm]);
 const handleToggleFavorite = (course) => {
 const exists = favorites.some((fav) => fav.id === course.id);
 if (exists) {
 const updatedFavorites = favorites.filter((fav) => fav.id !==
course.id);
 setFavorites(updatedFavorites);
 return;
 }
 setFavorites([...favorites, course]);
 };
 return (
 <main className="app">
 <Header />
 <section className="summary">
 <p>Total de cursos: {courses.length}</p>
 <p>Favoritos: {favorites.length}</p>
 </section>
 <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm}
/>
 {loading && <p className="message">Cargando cursos...</p>}
 {error && (
 <div className="error">
 <p>{error}</p>
 <button type="button" onClick={loadCourses}>
 Reintentar
 </button>
 </div>
 )}
 {!loading && !error && (
 <CourseList
 courses={filteredCourses}
 favorites={favorites}
 onToggleFavorite={handleToggleFavorite}
 />
 )}
 </main>
 );
}
export default App;