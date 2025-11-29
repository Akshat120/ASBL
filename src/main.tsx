import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("Failed to find the root element");
} else {
  try {
    createRoot(rootElement).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  } catch (error) {
    console.error("Error rendering the app:", error);
    rootElement.innerHTML = `<div style="color: red; padding: 20px;">
      <h1>Something went wrong</h1>
      <p>Check the console for more details.</p>
      <pre>${error instanceof Error ? error.message : JSON.stringify(error)}</pre>
    </div>`;
  }
}
