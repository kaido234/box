// App.jsx
import Header from './Header';
import Box from './Box';
import './App.css';

function App() {
  const userDetails = {
    name: "Dave Vincent Isip", // Updated name
    subjectCode: "CPEITEL" // Updated subject code
  };

  return (
    <div className="app-container">
      <Header name={userDetails.name} />
      <Box subjectCode={userDetails.subjectCode} />
    </div>
  );
}

export default App;