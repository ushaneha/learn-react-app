import { createRoot } from "react-dom/client"
import logo from './logo.svg'

const root = createRoot(document.getElementById("root"))

/**
 * Challenge (part 1):
 * Create a custom "Page" component
 * 
 * It should return an ordered list with the reasons why you're
 * excited to be learning React :)
 * 
 * Render the Page component.
 */

function Page() {
    return  (
        <ol>
            <li>I am excited to upskill myself</li>
            <li>I am excited to challenge myself</li>
            <li>I am excited to grow my knowledge base</li>
        </ol>
    )
}

root.render(
    <Page />
)


/**
Challenge: 

Part 2: 
- Add a `<header>` element with an `<img />` element with the image of the 
  React logo inside (src="react-logo.png") and make sure to set the 
  width to something more manageable so it doesn't take up the whole screen.
  Also, as always, you should include some alt text on the image.
- Add an `<h1>` with some text describing the page. (E.g. "Reasons
  I'm excited to learn React"). Place it above the ordered list, then wrap
  the `<h1>` and `<ol>` inside a `<main>` element to keep our semantic
  structure flowing well.
- Add a `<footer>` after the list that says: 
    "© 20xx <last name here> development. All rights reserved."
 */

function PageTwo() {
    return  (
        <>
            <header>
                <img src="/public/logo192.png" alt="logo" width={"40px"} />
            </header>
            <main>
                <h1>Heya!</h1>
                <ol>
                    <li>I am excited to upskill myself</li>
                    <li>I am excited to challenge myself</li>
                    <li>I am excited to grow my knowledge base</li>
                </ol>
            </main>
            <footer>
                © 2025 React
            </footer>
        </>

    )
}


/** Mini Challenge:
 * 
 * Move the `header` element from the Page component into 
 * its own component called "Header"
 * 
 * Then render an instance of the Header component inside
 * the Page component where the `header` used to be.
 */

/**
 * Challenge:
 * 
 * Using flexbox, line up the `li`s horizontally and put them inline
 * with the React logo.
 * 
 * NOTE: for practice's sake, don't select any
 * elements, but use classes for all styling.
 */

function Header() {
    return (
        <header className="header">
            <img src={logo} width="60px" alt="React logo" />
            <nav>
                <ul className="nav-list">
                    <li className="nav-list-item">Pricing</li>
                    <li className="nav-list-item">About</li>
                    <li className="nav-list-item">Contact</li>
                </ul>
            </nav>
        </header>
    )
}

function MainContent(){
    return (
        <main>
            <h1>Heya!</h1>
            <ol>
                <li>I am excited to upskill myself</li>
                <li>I am excited to challenge myself</li>
                <li>I am excited to grow my knowledge base</li>
            </ol>
        </main>
    )
}

function Footer(){
    return (
        <footer>
                © 2025 React
        </footer>
    )
}



function PageThree() {
    return  (
        <>
            <Header />
            <MainContent />
            <Footer />
        </>

    )
}




export default PageThree;