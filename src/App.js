import './App.css';
// import PageThree from './Challenges';
// import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import TravelJournal from './components/projects/TravelJournal/TravelJournal'
import Joke from './components/projects/Jokes/Joke'
// import Header from './components/projects/Recipes/Header';
import RecipeContainer from './components/projects/Recipes/RecipeContainer';
import Counter from './components/projects/Counter/Counter';
import Contact from './components/projects/Contact/Contact';
import Form from './components/projects/FormLogin/Form';
import SoundPads from './components/projects/SoundPads/SoundPads';
import MemeApp from './components/projects/Meme Generator/Main';
import StarWar from './components/projects/StarWars/StarWar';


function App() {
  return (
    <div>
    {/* <Header /> */}
    {/* <MainContent /> */}
    {/* <TravelJournal /> */}
    {/* <Joke /> */}
    <RecipeContainer />
    {/* <Counter /> */}
    {/* <Contact /> */}
    {/* <Form /> */}
    {/* <SoundPads darkMode={true}/> */}
    {/* <MemeApp /> */}
    {/* <StarWar /> */}
    
    <Footer />
    </div>
  );
}

export default App; 
