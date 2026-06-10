import { useState } from "react";
import "../App.css";
import logo from "../assets/Bluescope logo.jpg";
//import background from "../assets/BBNA Background.jpg";
import userImg from "../assets/react.svg";
import { FlagPrideIntersexInclusiveProgressFilled } from "@fluentui/react-icons";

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

const buttonsList = [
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

const screensList = [
  {
    title: "Home",
  },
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
  const [infoButtons, setInfoButtons] = useState(userButtons);
  const [screen, setScreen] = useState("Home");
  const [selectedButton, setSelectedButton] = useState(null);

  // function handleInfoClick(btn) {
  //   setInfoButtons((infoButtons) => [...infoButtons, btn]);
  // }

  function handleSelection(btn) {
    setSelectedButton((cur) => (cur?.id === btn.id ? null : btn));
  }

  // function handleSubmit(e) {
  //   e.preventDefault();

  //   console.log(screen);

  //   setInit(false);
  // }

  const screenTitle = "Detail Plasma Production Log";

  // const screen = function() {
  //   prompt('Which screen');
  // }

  return (
    <div className="screen">
      <Header logo={logo} screenTitle={screenTitle} userImg={userImg} />
      <UserInfo
        infoButtons={infoButtons}
        onSelection={handleSelection}
        selectedButton={selectedButton}
      />
      {/* <InfoButton /> */}
      <Navigation buttonsList={buttonsList} onClick={setScreen} />
      <Footer />
    </div>
  );
}

function Header({ logo, screenTitle, userImg }) {
  return (
    <div className="header">
      <img src={logo} className="logo"></img>
      <h1 className="screen-title">{screenTitle}</h1>
      <img src={userImg} className="user-img"></img>
    </div>
  );
}

function UserInfo({ infoButtons, onSelection, selectedButton }) {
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
    // <ul className="user-ul">
    //   {infoButtons.map((btn) => {
    //     <InfoButton btn={btn} key={btn.title} />;
    //   })}
    // </ul>
  );
}

// function InfoButtonsList({ infoButtons }) {
//   return (
//     <>
//       {infoButtons.map((btn) => (
//         <li className="user-li" key={btn.title}>
//           <h2 className="info-header">{btn.title}</h2>
//           <button className="infoBtn">{btn.test}</button>
//         </li>
//       ))}
//     </>
//   );
// }

function InfoButton({ btn, onSelection, selectedButton }) {
  const isSelected = selectedButton?.id === btn.id;
  return (
    // <li className="user-li">
    //   <h2 className="info-header">{btn.title}</h2>
    //   <button className="infoBtn">{btn.text}</button>
    // </li>
    <li className="user-li">
      <h2 className="info-header">{btn.title}</h2>
      <button className="infoBtn">{btn.text}</button>
    </li>
  );
}

function ScreenButtons({ title, onClick }) {
  //const [alert, setAlert] = useState("");
  function handleClick() {
    onClick(title);
  }

  return (
    <li className="scr-btn-li">
      <button className="scr-btn" onClick={handleClick}>
        {title}
      </button>
    </li>
  );
}

function Navigation({ buttonsList, onClick }) {
  return (
    <div className="btn-list">
      <ul className="main-ul">
        {buttonsList.map((button) => (
          <ScreenButtons
            title={button.title}
            key={button.title}
            onClick={button.onClick}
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
