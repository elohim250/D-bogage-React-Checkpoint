import Card from "react-bootstrap/Card";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "Ali";

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "40px",
      }}
    >
      <Card style={{ width: "20rem" }}>
        <Image />

        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <h2>Hello, {firstName ? firstName : "there!"}</h2>

      {firstName && (
        <img
          src="https://i.pravatar.cc/150"
          alt="profil"
          style={{
            borderRadius: "50%",
            marginTop: "20px",
          }}
        />
      )}
    </div>
  );
}

export default App;
