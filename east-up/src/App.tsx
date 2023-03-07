import './App.css';
import 'storybook/dist/css/head.css';
import { Button, Hero, Heading, TextPassage, Feature } from 'storybook';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="media-image">
          <img src="./blockparty.png" alt="blockparty" />
        </div>
        <h1>Hey team look at my cool app.</h1>
        <Button text="Banana" variant="primary" onClick={() => {console.log('your getting a banana')}} />
        <Feature
          imgAlt="Placeholder Text"
          imgSrc="https://pitch-assets.imgix.net/8051bd92-e650-4d66-b6d3-0b43b6a8114e?pitch-bytes=3162&pitch-content-type=image%2Fpng&w=1679&h=2381&fit=max&auto=format&q=100"
        >
          <Heading tagName="h2">
            Feature title
          </Heading>
          <TextPassage className="cn-u-margin-top-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
          </TextPassage>
        </Feature>
        <Hero
          imgAlt="Hero Alt Txt"
          imgSrc="https://pitch-assets.imgix.net/2e09453a-57df-460d-96f3-fe024d36e849?pitch-bytes=2988822&pitch-content-type=image%2Fpng&w=2000&h=2000&fit=max&auto=format&q=100"
        >
          <Heading tagName="h1">
            Hero title
          </Heading>
          <TextPassage className="cn-u-margin-top-lg">
            This is the hero description
          </TextPassage>
        </Hero>
        
      </header>
    </div>
  );
}

export default App;
