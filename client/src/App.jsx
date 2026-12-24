import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Web3Provider } from "./context/Web3Context";
import Home from "./pages/Home";
import AllowList from "./pages/AllowList";
import UploadFile from "./pages/UploadFile";
import MyFiles from "./pages/MyFiles";
import Working from "./pages/Working";

const App = () => {
  return (
    <Web3Provider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<UploadFile />} />
          <Route path="/myfiles" element={<MyFiles />} />
          <Route path="/allowlist" element={<AllowList />} />
          <Route path="/working" element={<Working />} />
        </Routes>
      </Router>
    </Web3Provider>
  );
};

export default App;
