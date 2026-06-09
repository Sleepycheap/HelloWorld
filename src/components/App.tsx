// import React from 'react';
// import {
//   Text,
//   makeStyles,
//   shorthands,
//   tokens,
//   FluentProvider,
//   webLightTheme,
//   Card,
//   Badge,
//   Button
// } from '@fluentui/react-components';
// import { CodeRegular, HeartRegular } from '@fluentui/react-icons';

// import './App.css';

// const useStyles = makeStyles({
//   root: {
//     height: '100vh',
//     width: '100vw',
//     backgroundColor: tokens.colorNeutralBackground1,
//     ...shorthands.padding('20px'),
//     display: 'flex',
//     alignItems: 'flex-start',
//     justifyContent: 'center',
//     overflowY: 'auto',
//     overflowX: 'auto',
//     boxSizing: 'border-box',
//   },
//   container: {
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     justifyContent: 'flex-start',
//     maxWidth: '600px',
//     width: '100%',
//     minHeight: '100%',
//     ...shorthands.gap('32px'),
//     ...shorthands.padding('20px', '0'),
//   },
//   card: {
//     width: '100%',
//     ...shorthands.padding('40px'),
//     textAlign: 'center',
//     backgroundColor: tokens.colorNeutralBackground1,
//   },
//   heroText: {
//     fontSize: tokens.fontSizeHero900,
//     fontWeight: tokens.fontWeightSemibold,
//     color: tokens.colorNeutralForeground1,
//     lineHeight: tokens.lineHeightHero900,
//     marginBottom: '16px',
//     '@media (max-width: 768px)': {
//       fontSize: tokens.fontSizeHero700,
//     },
//   },
//   heartIcon: {
//     color: tokens.colorPaletteRedForeground1,
//     fontSize: '1.2em',
//     verticalAlign: 'middle',
//     ...shorthands.margin('0', '8px'),
//   },
//   subtitle: {
//     fontSize: tokens.fontSizeBase400,
//     color: tokens.colorNeutralForeground2,
//     lineHeight: tokens.lineHeightBase400,
//     marginBottom: '24px',
//     '@media (max-width: 768px)': {
//       fontSize: tokens.fontSizeBase300,
//     },
//   },
//   badgeContainer: {
//     display: 'flex',
//     justifyContent: 'center',
//     ...shorthands.gap('12px'),
//     marginBottom: '32px',
//     flexWrap: 'wrap',
//   },
//   buttonContainer: {
//     display: 'flex',
//     ...shorthands.gap('16px'),
//     flexWrap: 'wrap',
//     justifyContent: 'center',
//   },
//   button: {
//     minWidth: '120px',
//   },
//   footer: {
//     fontSize: tokens.fontSizeBase200,
//     color: tokens.colorNeutralForeground3,
//     textAlign: 'center',
//   },
// });

// const App: React.FC = () => {
//   const styles = useStyles();

//   return (
//     <FluentProvider theme={webLightTheme}>
//       <div className={styles.root}>
//         <div className={styles.container}>
//           <Card className={styles.card}>
//             <Text className={styles.heroText}>
//               Power Platform
//               <HeartRegular className={styles.heartIcon} />
//               Code
//             </Text>
//             <Text className={styles.subtitle}>
//               Build modern business applications with the power of code and the simplicity of Power Platform—a secure, scalable, and fully managed platform designed to accelerate innovation.
//             </Text>
//             <div className={styles.badgeContainer}>
//               <Badge appearance="filled" color="brand">
//                 Power Apps Code Apps
//               </Badge>
//               <Badge appearance="outline" color="success">
//                 Fluent UI v9
//               </Badge>
//               <Badge appearance="outline" color="important">
//                 React + TypeScript
//               </Badge>
//             </div>

//             <div className={styles.buttonContainer}>
//               <Button
//                 appearance="primary"
//                 icon={<CodeRegular />}
//                 className={styles.button}
//                 onClick={() => window.open('https://aka.ms/codeapps', '_blank')}
//               >
//                 Get Started
//               </Button>
//             </div>
//           </Card>

//           <Text className={styles.footer}>
//             Ready to build amazing applications? Start coding with Power Platform today!
//           </Text>
//         </div>
//       </div>
//     </FluentProvider>
//   );
// };

// export default App;

// import { useState } from "react";
// import Logo from "./Logo.tsx";
// import Form from "./Form.tsx";
// import PackingList from "./PackingList.tsx";
// import Stats from "./Stats.tsx";

// export default function App() {
//   const [items, setItems] = useState([]);

//   function handleAddItems(item) {
//     setItems((items) => [...items, item]);
//   }

//   function handleDeleteItem(id) {
//     setItems((items) => items.filter((item) => item.id !== id));
//   }

//   function handleClearItems(items) {
//     // confirmation window
//     const confirmed = window.confirm(
//       "Are you sure you eant to delete all items?",
//     );

//     if (confirmed) setItems([]);
//   }

//   function handleTogglePacked(id) {
//     setItems((items) =>
//       items.map((item) =>
//         item.id === id ? { ...item, packed: !item.packed } : item,
//       ),
//     );
//   }

//   return (
//     <div className="app">
//       <Logo />
//       <Form onAddItems={handleAddItems} />
//       <PackingList
//         items={items}
//         onDeleteItem={handleDeleteItem}
//         onToggleItem={handleTogglePacked}
//         onClearItems={handleClearItems}
//       />
//       <Stats items={items} />
//     </div>
//   );
// }

import { useState } from "react";
import "../App.css";
//import React from "react";
import logo from "../assets/Bluescope logo.jpg";
//import background from "../assets/BBNA Background.jpg";
import userImg from "../assets/react.svg";
import test from "node:test";
import { sendCustomMessage } from "@microsoft/teams-js";

export default function App() {
  // let date = "";

  const screenTitle = "Detail Plasma Production Log";
  const infoButtons = [
    {
      title: "Name",
    },
    {
      title: "Date",
    },
    {
      title: "Shift",
    },
    {
      title: "Location",
    },
    {
      title: "Line",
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

  return (
    <div className="screen">
      <Header logo={logo} screenTitle={screenTitle} userImg={userImg} />
      <UserInfo infoButtons={infoButtons} />
      <Navigation buttonsList={buttonsList} />
      <Footer />
    </div>
  );
}

function Header({ logo, screenTitle, userImg }) {
  return (
    <header className="header">
      <span>
        <img src={logo} className="logo"></img>
      </span>
      <h1 className="screen-title">{screenTitle}</h1>
      <span>
        <img src={userImg} className="user-img"></img>
      </span>
    </header>
  );
}

function UserInfo({ infoButtons }) {
  const [btnTxt, setBtnTxt] = useState("n/a");
  function handleClick(e) {
    let txt = prompt("enter a value");
    setBtnTxt(txt);
  }

  return (
    <div className="user-sidebar">
      <ul className="user-ul">
        {infoButtons.map((btn) => (
          <li className="user-li" key={btn.title}>
            <h2 className="info-header">{btn.title}</h2>
            <button
              className="infoBtn"
              onClick={(e) => handleClick(e.target.value)}
            >
              {btnTxt}
            </button>
            {/* {<p></p>} */}
          </li>
        ))}
      </ul>
    </div>
  );
}

// function ButtonText({ text }) {
//   return <p>{text}</p>;
// }

function ScreenButtons({ title }) {
  //const [alert, setAlert] = useState("");
  function handleClick() {
    alert(`Navigate to ${title}`);
  }

  return (
    <li className="scr-btn-li">
      <button className="scr-btn" onClick={handleClick}>
        {title}
      </button>
    </li>
  );
}

function Navigation({ buttonsList }) {
  return (
    <div className="btn-list">
      <ul className="main-ul">
        {buttonsList.map((button) => (
          <ScreenButtons title={button.title} key={button.title} />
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
