import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "./firebase/firebase";
import {
  doc,
  setDoc,
  onSnapshot,
} from "firebase/firestore";

import {
  LayoutDashboard,
  Lightbulb,
  Zap,
  ShieldCheck,
  Activity,
  Settings,
  Home,
  Wifi,
  Menu,
  X,
  LogOut,
} from "lucide-react";

import Dashboard from "./pages/dashboard";
import Devices from "./pages/devices";
import Energy from "./pages/energy";
import Security from "./pages/security";
import ActivityPage from "./pages/activity";
import SettingsPage from "./pages/settings";

import Login from "./login";
import Register from "./register";

import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showRegister, setShowRegister] = useState(false);

  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [bulbOn, setBulbOn] = useState(false);
  const [loading, setLoading] = useState(false);

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "system"
  );

  /* ================================
     AUTHENTICATION
  ================================= */

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  /* ================================
     BULB STATUS LISTENER
  ================================= */

  useEffect(() => {
    if (!user) return;

    const bulbRef = doc(db, "devices", "smart-bulb");

    const unsubscribe = onSnapshot(
      bulbRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setBulbOn(Boolean(data.state));
        } else {
          setBulbOn(false);
        }
      },
      (error) => {
        console.error("Bulb status error:", error);
      }
    );

    return () => unsubscribe();
  }, [user]);

  /* ================================
     THEME
  ================================= */

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const handleChange = () => {
      if (theme === "system") {
        applyTheme("system");
      }
    };

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, [theme]);

  function applyTheme(selectedTheme) {
    const root = document.documentElement;

    if (selectedTheme === "dark") {
      root.classList.add("dark");
    } else if (selectedTheme === "light") {
      root.classList.remove("dark");
    } else {
      if (
        window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches
      ) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }

  function changeTheme(newTheme) {
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
  }

  /* ================================
     BULB CONTROL
  ================================= */

  async function toggleBulb() {
    if (!user) return;

    setLoading(true);

    try {
      const newState = !bulbOn;

      await setDoc(
        doc(db, "devices", "smart-bulb"),
        {
          name: "Living Room Bulb",
          type: "smart-bulb",
          state: newState,
          userId: user.uid,
          updatedAt: new Date(),
        },
        { merge: true }
      );

      setBulbOn(newState);
    } catch (error) {
      console.error("Failed to control bulb:", error);
    } finally {
      setLoading(false);
    }
  }

  /* ================================
     NAVIGATION
  ================================= */

  function navigate(page) {
    setActivePage(page);
    setSidebarOpen(false);
  }

  /* ================================
     LOGOUT
  ================================= */

  async function handleLogout() {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  /* ================================
     AUTH LOADING
  ================================= */

  if (authLoading) {
    return (
      <div className="auth-loading">
        <div className="auth-loading-card">
          <div className="loading-logo">
            <Home size={22} />
          </div>

          <h2>SmartHome</h2>

          <p>Loading your smart home...</p>
        </div>
      </div>
    );
  }

  /* ================================
     LOGIN / REGISTER
  ================================= */

  if (!user) {
    if (showRegister) {
      return (
        <Register
          onLogin={() => setShowRegister(false)}
        />
      );
    }

    return (
      <Login
        onRegister={() => setShowRegister(true)}
      />
    );
  }

  /* ================================
     MAIN APPLICATION
  ================================= */

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark"
          ? "bg-[#050505] text-white"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* MOBILE HEADER */}

      <header
        className={`fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b px-5 backdrop-blur-xl lg:hidden ${
          theme === "dark"
            ? "border-neutral-800 bg-[#0a0a0a]/95"
            : "border-slate-200 bg-white/95"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-500/20">
            <Home size={18} />
          </div>

          <div>
            <p className="text-xs font-bold">
              SmartHome
            </p>

            <p
              className={`text-[8px] ${
                theme === "dark"
                  ? "text-neutral-500"
                  : "text-slate-400"
              }`}
            >
              IoT Automation
            </p>
          </div>
        </div>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            theme === "dark"
              ? "bg-neutral-900 text-white"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          {sidebarOpen ? (
            <X size={19} />
          ) : (
            <Menu size={19} />
          )}
        </button>
      </header>

      {/* SIDEBAR */}

      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 w-64 border-r transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        } ${
          theme === "dark"
            ? "border-neutral-800 bg-[#0a0a0a]"
            : "border-slate-200 bg-white"
        }`}
      >
        {/* BRAND */}

        <div
          className={`flex h-20 items-center gap-3 border-b px-6 ${
            theme === "dark"
              ? "border-neutral-900"
              : "border-slate-100"
          }`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-500/20">
            <Home size={20} />
          </div>

          <div>
            <h1 className="text-sm font-bold">
              SmartHome
            </h1>

            <p
              className={`text-[8px] uppercase tracking-[0.15em] ${
                theme === "dark"
                  ? "text-neutral-500"
                  : "text-slate-400"
              }`}
            >
              IoT Automation
            </p>
          </div>
        </div>

        {/* NAVIGATION */}

        <nav className="px-3 py-6">
          <p
            className={`mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.2em] ${
              theme === "dark"
                ? "text-neutral-600"
                : "text-slate-400"
            }`}
          >
            Main Menu
          </p>

          <NavItem
            icon={<LayoutDashboard size={17} />}
            label="Dashboard"
            active={activePage === "dashboard"}
            dark={theme === "dark"}
            onClick={() => navigate("dashboard")}
          />

          <NavItem
            icon={<Lightbulb size={17} />}
            label="Devices"
            active={activePage === "devices"}
            dark={theme === "dark"}
            onClick={() => navigate("devices")}
          />

          <NavItem
            icon={<Zap size={17} />}
            label="Energy"
            active={activePage === "energy"}
            dark={theme === "dark"}
            onClick={() => navigate("energy")}
          />

          <NavItem
            icon={<ShieldCheck size={17} />}
            label="Security"
            active={activePage === "security"}
            dark={theme === "dark"}
            onClick={() => navigate("security")}
          />

          <NavItem
            icon={<Activity size={17} />}
            label="Activity"
            active={activePage === "activity"}
            dark={theme === "dark"}
            onClick={() => navigate("activity")}
          />

          <div
            className={`my-6 border-t ${
              theme === "dark"
                ? "border-neutral-900"
                : "border-slate-100"
            }`}
          />

          <p
            className={`mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.2em] ${
              theme === "dark"
                ? "text-neutral-600"
                : "text-slate-400"
            }`}
          >
            System
          </p>

          <NavItem
            icon={<Settings size={17} />}
            label="Settings"
            active={activePage === "settings"}
            dark={theme === "dark"}
            onClick={() => navigate("settings")}
          />
        </nav>

        {/* USER + CONNECTION */}

        <div className="absolute bottom-5 left-4 right-4">
          <div
            className={`mb-3 rounded-2xl border p-3 ${
              theme === "dark"
                ? "border-neutral-800 bg-neutral-900/60"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <p
              className={`truncate text-[9px] font-medium ${
                theme === "dark"
                  ? "text-neutral-300"
                  : "text-slate-600"
              }`}
            >
              {user?.email}
            </p>
          </div>

          <div
            className={`rounded-2xl border p-4 ${
              theme === "dark"
                ? "border-emerald-900/40 bg-emerald-950/20"
                : "border-emerald-200 bg-emerald-50"
            }`}
          >
            <div className="flex items-center gap-3">
              <Wifi
                size={17}
                className="text-emerald-500"
              />

              <div>
                <p className="text-[10px] font-bold text-emerald-500">
                  IoT Online
                </p>

                <p className="text-[8px] text-emerald-500/70">
                  System connected
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-semibold transition ${
              theme === "dark"
                ? "border-neutral-800 text-neutral-400 hover:bg-neutral-900 hover:text-white"
                : "border-slate-200 text-slate-600 hover:bg-slate-100"
            }`}
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>
      </aside>

      {/* MOBILE OVERLAY */}

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* MAIN */}

      <main className="min-h-screen lg:ml-64">
        {/* TOP BAR */}

        <div
          className={`hidden h-20 items-center justify-between border-b px-8 backdrop-blur-xl lg:flex ${
            theme === "dark"
              ? "border-neutral-800 bg-[#050505]/90"
              : "border-slate-200 bg-white/90"
          }`}
        >
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-violet-500">
              SMART HOME CONTROL CENTER
            </p>

            <p
              className={`mt-1 text-xs ${
                theme === "dark"
                  ? "text-neutral-500"
                  : "text-slate-400"
              }`}
            >
              Monitor and control your connected home.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-900/30 bg-emerald-950/20 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />

            <span className="text-[9px] font-bold text-emerald-500">
              SYSTEM ONLINE
            </span>
          </div>
        </div>

        {/* PAGE CONTENT */}

        <div className="pt-16 lg:pt-0">
          {activePage === "dashboard" && (
            <Dashboard
              bulbOn={bulbOn}
              toggleBulb={toggleBulb}
              loading={loading}
            />
          )}

          {activePage === "devices" && <Devices />}

          {activePage === "energy" && <Energy />}

          {activePage === "security" && <Security />}

          {activePage === "activity" && (
            <ActivityPage />
          )}

          {activePage === "settings" && (
            <SettingsPage
              theme={theme}
              changeTheme={changeTheme}
            />
          )}
        </div>
      </main>
    </div>
  );
}

/* ================================
   NAVIGATION ITEM
================================ */

function NavItem({
  icon,
  label,
  active,
  dark,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`group mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-medium transition-all ${
        active
          ? "bg-violet-600 text-white shadow-lg shadow-violet-500/20"
          : dark
            ? "text-neutral-400 hover:bg-neutral-900 hover:text-white"
            : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}