import "./App.css";
import Home from "./Home";
import About from "./pages/About";
import Others from "./pages/Others";
import Page from "./pages/Page";

import { StrictMode } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <StrictMode>
      <header>aaaa</header>
      <main>
        <Routes>
          {/* Route는 http://localhost:3000/<path 경로>로 
        접근했을 때 특정 함수를 동작하게 해준다.
        */}
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/others" element={<Others />} />
          <Route path="/page/:id" element={<Page />} />
          {/* 주소가 Home이 입력이 안됨.즉 http://localhost:3000/ */}
          <Route path="*" element={<Home />} />
          {/* 주소가 Home이 입력됨.즉 http://localhost:3000/Home  */}
          {/* <Route path="*" element={<Navigate to="/Home" />} /> */}
        </Routes>
      </main>
      <footer>bbbb</footer>
    </StrictMode>
  );
}

export default App;
