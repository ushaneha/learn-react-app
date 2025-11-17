import './App.css';
// import PageThree from './Challenges';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import TravelJournal from './components/projects/TravelJournal/TravelJournal'
import Joke from './components/projects/Jokes/Joke'

function App() {
  return (
    <div>
    <Header />
    <MainContent />
    <TravelJournal />
    <Joke />
    <Footer />
    </div>
  );
}

export default App; 
