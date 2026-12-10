import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Route, Routes } from "react-router";
import { Provider } from "react-redux";
import store from "./redux/store.js";
import Users from "./Components/Users.jsx";
import AddUser from "./Components/Add-user.jsx";
import EditUser from "./Components/Edit-user.jsx";
import Home from "./Components/Home.jsx";
import UpdateUser from "./Components/UpdateUser.jsx";
 

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route   element={<App />}>
        <Route path="/" element={<Home/>}/>

        <Route path="/users" element={<Users/>} />
        <Route path="/add-user" element={<AddUser/>} />
        <Route path="/edit-user" element={<EditUser/>} />
        <Route path="/edit-user/:id" element={<UpdateUser/>} />

        </Route>
      </Routes>
    </BrowserRouter>
  </Provider>
);
