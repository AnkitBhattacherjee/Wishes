import { createHashRouter } from "react-router";
import Desktop from "../imports/Desktop1";
import WishPage from "./components/WishPage";
import RoomPage from "./components/RoomPage";

function RootErrorBoundary() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#1a0f26] via-[#0d0716] to-[#05010a] text-white p-6">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 text-center shadow-2xl flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-rose-500/20 border border-rose-400/40 flex items-center justify-center text-3xl mb-4">
          💌
        </div>
        <h2 className="text-2xl font-bold text-amber-200 mb-2">
          Celebration Moments ✨
        </h2>
        <p className="text-sm text-white/80 mb-6 leading-relaxed">
          Let's return to the celebration room and load your memories!
        </p>
        <button
          onClick={() => {
            window.location.hash = "#/";
            window.location.reload();
          }}
          className="px-6 py-2.5 rounded-full text-white font-bold text-sm bg-gradient-to-r from-pink-500 to-rose-500 hover:scale-105 active:scale-95 transition-all shadow-lg cursor-pointer"
        >
          Return to Celebration ✨
        </button>
      </div>
    </div>
  );
}

export const router = createHashRouter([
  {
    path: "/",
    Component: Desktop,
    ErrorBoundary: RootErrorBoundary,
  },
  {
    path: "/wish",
    Component: WishPage,
    ErrorBoundary: RootErrorBoundary,
  },
  {
    path: "/room",
    Component: RoomPage,
    ErrorBoundary: RootErrorBoundary,
  },
  {
    path: "*",
    Component: Desktop,
    ErrorBoundary: RootErrorBoundary,
  },
]);
