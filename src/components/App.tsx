import { useState } from "react";
import "../App.css";
import logo from "../assets/BlueScope_Logo_RGB_White.png";
//import background from "../assets/BBNA Background.jpg";
import userImg from "../assets/react.svg";
import home from "../assets/home.svg";
// import logo2 from "../assets/Header_Logo.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";

library.add(fas, far, fab);

const userButtons = [
  {
    id: 1,
    title: "Name",
    text: "Enter your name",
    prompt: "What is your name?",
  },
  {
    id: 2,
    title: "Date",
    text: "Todays Date",
    prompt: "What is todays date",
  },
  {
    id: 3,
    title: "Shift",
    text: "Enter your shift",
    prompt: "What is your shift?",
  },
  {
    id: 4,
    title: "Location",
    text: "Enter your location",
    prompt: "Where are you located?",
  },
  {
    id: 5,
    title: "Line",
    text: "Enter the line you are working on",
    prompt: "What line are you working on?",
  },
];

const screensList = [
  {
    title: "Measurements",
  },
  {
    title: "Additional Quality Checks",
  },
  {
    title: "Material Issues",
  },
  {
    title: "Other Issues",
  },
  {
    title: "Equipment Verification",
  },
  {
    title: "Downtime",
  },
  {
    title: "Production Performance",
  },
  {
    title: "Comments",
  },
];

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

export default function App() {
  const [batch, setBatch] = useState(null);
  const [infoButtons, setInfoButtons] = useState(userButtons);
  const [screen, setScreen] = useState("Home");
  const [selectedButton, setSelectedButton] = useState(null);
  const [screenTitle, setScreenTitle] = useState(
    "Detail Plasma Production Log",
  );

  function handleBatch(i) {
    setBatch(i);
  }

  function handleScreen(i) {
    setScreen(i);
  }

  function handleSelection(btn) {
    setSelectedButton((cur) => (cur?.id === btn.id ? null : btn));
  }

  function handleScreenTitle(i) {
    setScreenTitle(i);
  }

  return (
    <div className="screen">
      {screen === "Home" && (
        <div className="home">
          <Header
            logo={logo}
            screenTitle={screenTitle}
            img={userImg}
            handleScreenTitle={handleScreenTitle}
            screen={screen}
            handleScreen={handleScreen}
          />
          <UserInfo
            infoButtons={infoButtons}
            onSelection={handleSelection}
            selectedButton={selectedButton}
            // btnTxt={btnTxt}
            // changeText={handleChangeText}
          />
          {/* <InfoButton /> */}
          <Navigation
            buttonsList={screensList}
            handleScreen={handleScreen}
            screen={screen}
            handleScreenTitle={handleScreenTitle}
            screenTitle={screenTitle}
          />
          <Footer />
        </div>
      )}
      {screen === "Measurements" && (
        <Measurements
          batch={batch}
          handleBatch={handleBatch}
          logo={logo}
          screen={screen}
          img={home}
          handleScreen={handleScreen}
          handleScreenTitle={handleScreenTitle}
          screenTitle={screenTitle}
        />
      )}
    </div>
  );
}

function Header({
  logo,
  screenTitle,
  img,
  handleScreenTitle,
  screen,
  handleScreen,
}) {
  function handleClick() {
    if (screen !== "Home") {
      handleScreen("Home");
      handleScreenTitle("Detail Plasma Production Log");
    }
  }

  return (
    <div className="header">
      <img src={logo} className="logo"></img>
      <h1 className="screen-title">{screenTitle}</h1>
      <button onClick={() => handleClick(screen)} className="btn-home">
        <img
          src={img}
          className={`user-img ${img === userImg ? "" : screenTitle}`}
        ></img>
      </button>
    </div>
  );
}

function UserInfo({
  infoButtons,
  onSelection,
  selectedButton,
  // btnTxt,
  // changeText,
}) {
  return (
    <div>
      <ul className="user-ul">
        {infoButtons.map((btn) => (
          <InfoButton
            btn={btn}
            key={btn.id}
            onSelection={onSelection}
            selectedButton={selectedButton}
          />
        ))}
      </ul>
    </div>
  );
}

function InfoButton({ btn, onSelection, selectedButton }) {
  const [btnTxt, setBtnTxt] = useState(btn.text);
  const isSelected = selectedButton?.id === btn.id;

  function handleClick(e) {
    let text = prompt(e.prompt);
    setBtnTxt(text);
  }

  // populateText(btn);

  // function handleClick(e) {
  //   let text = prompt(e.prompt);
  // }

  return (
    <li className="user-li">
      <h2 className="info-header">{btn.title}</h2>
      <button className="infoBtn" onClick={() => handleClick(btn)}>
        {btnTxt}
      </button>
    </li>
  );
}

function ScreenButtons({
  title,
  screen,
  screenTitle,
  handleScreen,
  handleScreenTitle,
}) {
  // const [alert, setAlert] = useState("");
  function handleClick() {
    // setScreen(title);
    handleScreen(title);
    handleScreenTitle(title);
  }

  return (
    <li className="scr-btn-li">
      <button className="scr-btn" onClick={handleClick}>
        {title}
      </button>
    </li>
  );
}

function Navigation({
  buttonsList,
  handleScreenTitle,
  screen,
  handleScreen,
  screenTitle,
}) {
  return (
    <div className="btn-list">
      <ul className="main-ul">
        {buttonsList.map((button) => (
          <ScreenButtons
            title={button.title}
            key={button.title}
            handleScreenTitle={handleScreenTitle}
            screen={screen}
            screenTitle={screenTitle}
            handleScreen={handleScreen}
          />
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <div className="ftr">
      <p>Version:</p>
    </div>
  );
}

function Measurements({
  handleBatch,
  batch,
  screenTitle,
  img,
  handleScreen,
  logo,
  screen,
  handleScreenTitle,
}) {
  const [length, setLength] = useState(0);
  const [sequence, setSequence] = useState("");
  const [thickness, setThickness] = useState("");
  const [webId, setWebId] = useState("");
  const [width, setWidth] = useState(0);
  const [kerf, setKerf] = useState(0);

  function handleLessKerf() {
    setKerf(kerf - 1);
  }

  function handleMoreKerf() {
    setKerf(kerf + 1);
  }

  function handleLessWidth() {
    setWidth(width - 1);
  }

  function handleMoreWidth() {
    setWidth(width + 1);
  }

  function handleWebId(i) {
    setWebId(i);
  }

  function handleThickness(i) {
    setThickness(i);
  }

  function handleSequence(i) {
    setSequence(i);
  }

  function handleLessLength() {
    setLength(length - 1);
  }

  function handleMoreLength() {
    setLength(length + 1);
  }

  function handleSubmit(e) {
    e.preventDefault();

    alert(`Your quantity is ${quantity}`);
  }

  return (
    <div className="measurements">
      <Header
        logo={logo}
        screenTitle={screenTitle}
        img={home}
        screen={screen}
        handleScreenTitle={handleScreenTitle}
        handleScreen={handleScreen}
      />
      <div className="scr-body">
        <div className="form">
          <form className="meas-input" onSubmit={handleSubmit}>
            <div className="batch">
              <label>Batch</label>
              <input
                type="text"
                value={batch}
                onChange={(e) => handleBatch(Number(e.target.value))}
              />
            </div>
            <div className="sequence">
              <label>Sequence</label>
              <input
                type="text"
                value={sequence}
                onChange={(e) => handleSequence(e.target.value)}
              />
            </div>
            <div className="w-thickness">
              <label>Web Thickness</label>
              <input
                type="text"
                value={thickness}
                onChange={(e) => handleThickness(e.target.value)}
              />
            </div>
            <div className="web-id">
              <label>Web ID</label>
              <input
                type="text"
                value={webId}
                onChange={(e) => handleWebId(e.target.value)}
              />
            </div>
            {/* <button className="submit">Submit</button> */}
          </form>
        </div>

        <div className="contextBtns">
          <div className="web-length">
            <h3>Web Length</h3>
            <button onClick={handleLessLength}>-</button>
            {/* <input type="text" value={length} /> */}
            <p>{length}</p>
            <button onClick={handleMoreLength}>+</button>
          </div>
          <div className="w-width">
            <h3>Widest Web Width</h3>
            <button onClick={handleLessWidth}>-</button>
            {/* <input type="text" value={length} /> */}
            <p>{width}</p>
            <button onClick={handleMoreWidth}>+</button>
          </div>
          <div className="kerf-angle">
            <h3>Kerf Angle</h3>
            <button onClick={handleLessKerf}>-</button>
            {/* <input type="text" value={length} /> */}
            <p>{kerf}</p>
            <button onClick={handleMoreKerf}>+</button>
          </div>
        </div>
      </div>

      <div className="charts"></div>
    </div>
  );
}

// logo,
// screenTitle,
// img,
// handleScreen,
// screen,
// handleScreenTitle,
