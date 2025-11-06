import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { AuthProvider } from "./context/AuthContext";
import 'bootstrap/dist/css/bootstrap.min.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AuthProvider>
    <div className="app-background" style={{ minHeight: '100vh', width: '100%' }}>
      
      <App />
    </div>
  </AuthProvider>
);

reportWebVitals();
