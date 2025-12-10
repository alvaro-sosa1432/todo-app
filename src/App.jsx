import { Toaster } from "react-hot-toast";
import { TodoApp } from "./components/TodoApp";

function App() {
  return (
    <main className="bg-zinc-900 min-h-screen text-white">
      <div>
        <Toaster
          position="bottom-left"
          toastOptions={{
            duration: 1000,
            style: {
              background: "#fff",
              color: "#000",
            },
            success: {
              duration: 1000,
              iconTheme: {
                primary: "#10b981",
                secondary: "#fff",
              },
            },
            error: {
              duration: 1000,
            },
          }}
        />
        <TodoApp />
      </div>
    </main>
  );
}

export default App;
