import { CourseProvider } from './context/CourseContext';
import CourseBuilder from './components/modules/CourseBuilder';

function App() {
  return (
    <CourseProvider>
      <div className="min-h-screen">
        <CourseBuilder />
      </div>
    </CourseProvider>
  );
}

export default App;
