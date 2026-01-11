import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./redux/store"; // Sadece store'u içe aktarıyoruz
import App from "./components/App/App";
import "./index.css";

// DİKKAT: PersistGate ve persistor importlarını SİLDİK.

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      {/* PersistGate bileşenini kaldırdık, doğrudan App'i render ediyoruz */}
      <App />
    </Provider>
  </React.StrictMode>
);