import './App.css';
// import PageThree from './Challenges';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';


// function MyCustomCompnent() {
//   return(
//   <>
//     <h1>Components:</h1>
//     <p>Components are nothing but javascript functions which return html code.</p>
//     <p>Components are reusable</p>
//   </>
// )
// }

function App() {
  return (
    <div>
      {/* <header>
        <h1>Header</h1>
      </header> */}
      {/* <MyCustomCompnent /> */}
      {/* <PageThree /> */}

    <Header />
    <MainContent />
    <Footer />
    </div>
  );
}

export default App; 
