import { Toaster } from "react-hot-toast";
import { TodoApp } from "./components/TodoApp";

function App() {
  return (
    <main className="bg-zinc-900 h-screen text-white">
      <div>
        <Toaster
          position="bottom-left"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#fff",
              color: "#000",
            },
            success: {
              duration: 4000,
              iconTheme: {
                primary: "#10b981",
                secondary: "#fff",
              },
            },
            error: {
              duration: 4000,
            },
          }}
        />
        <TodoApp />
      </div>
    </main>
  );
}

export default App;
