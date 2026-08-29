import {
  User,
  Wifi,
  Bell,
  ShieldCheck,
  Palette,
  Save,
  CheckCircle2,
} from "lucide-react";

export default function Settings({ theme, changeTheme }) {
  return (
    <div className="min-h-screen px-5 py-8 sm:px-8">

      <div className="mx-auto max-w-4xl">

        {/* HEADER */}

        <div className="mb-8">

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-500">
            SYSTEM CONFIGURATION
          </p>

          <h1 className="text-3xl font-bold">
            Settings
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-neutral-400">
            Configure your smart home system.
          </p>

        </div>


        {/* HOME PROFILE */}

        <SettingsSection
          icon={<User size={18} />}
          title="Home Profile"
          description="Basic information about your smart home."
        >

          <div className="grid gap-4 sm:grid-cols-2">

            <InputField
              label="Home Name"
              value="My Smart Home"
            />

            <InputField
              label="Home Location"
              value="Smart Home"
            />

          </div>

        </SettingsSection>


        {/* IOT CONNECTION */}

        <SettingsSection
          icon={<Wifi size={18} />}
          title="IoT Connection"
          description="Connection status between your platform and IoT devices."
        >

          <div className="flex items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/20">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm dark:bg-neutral-900">
              <Wifi size={18} />
            </div>

            <div className="flex-1">

              <h3 className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                System Ready
              </h3>

              <p className="mt-1 text-[10px] text-emerald-600 dark:text-emerald-500">
                Ready to communicate with IoT devices.
              </p>

            </div>

            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-[8px] font-bold text-emerald-600 dark:bg-neutral-900">
              <CheckCircle2 size={11} />
              ONLINE
            </span>

          </div>

        </SettingsSection>


        {/* NOTIFICATIONS */}

        <SettingsSection
          icon={<Bell size={18} />}
          title="Notifications"
          description="Control how the smart home system alerts you."
        >

          <Toggle
            title="Device Notifications"
            description="Receive notifications when devices change state."
            enabled
          />

          <Toggle
            title="Security Alerts"
            description="Receive alerts when unusual activity is detected."
            enabled
          />

        </SettingsSection>


        {/* SECURITY */}

        <SettingsSection
          icon={<ShieldCheck size={18} />}
          title="Security"
          description="Smart home protection settings."
        >

          <div className="flex items-center justify-between rounded-2xl bg-slate-100 p-4 dark:bg-neutral-900">

            <div>

              <h3 className="text-xs font-bold">
                Smart Home Protection
              </h3>

              <p className="mt-1 text-[10px] text-slate-500 dark:text-neutral-500">
                Security monitoring is enabled.
              </p>

            </div>

            <span className="rounded-full bg-emerald-100 px-3 py-2 text-[8px] font-bold text-emerald-600 dark:bg-emerald-950/40">
              ENABLED
            </span>

          </div>

        </SettingsSection>


        {/* APPEARANCE */}

        <SettingsSection
          icon={<Palette size={18} />}
          title="Appearance"
          description="Choose how your smart home dashboard looks."
        >

          <div className="grid grid-cols-3 gap-3">

            <ThemeButton
              label="Light"
              active={theme === "light"}
              onClick={() => changeTheme("light")}
            />

            <ThemeButton
              label="Dark"
              active={theme === "dark"}
              onClick={() => changeTheme("dark")}
            />

            <ThemeButton
              label="System"
              active={theme === "system"}
              onClick={() => changeTheme("system")}
            />

          </div>

        </SettingsSection>


        {/* SAVE */}

        <button
          onClick={() =>
            alert("Settings saved successfully.")
          }
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-700"
        >

          <Save size={15} />

          Save Changes

        </button>

      </div>

    </div>
  );
}


/* SETTINGS SECTION */

function SettingsSection({
  icon,
  title,
  description,
  children,
}) {
  return (
    <section className="mb-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

      <div className="mb-6 flex items-center gap-3">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400">
          {icon}
        </div>

        <div>

          <h2 className="text-sm font-bold">
            {title}
          </h2>

          <p className="mt-1 text-[10px] text-slate-400 dark:text-neutral-500">
            {description}
          </p>

        </div>

      </div>

      {children}

    </section>
  );
}


/* INPUT */

function InputField({ label, value }) {
  return (
    <div>

      <label className="mb-2 block text-[10px] font-bold text-slate-500 dark:text-neutral-400">
        {label}
      </label>

      <input
        defaultValue={value}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white"
      />

    </div>
  );
}


/* TOGGLE */

function Toggle({
  title,
  description,
  enabled,
}) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-4 last:border-0 dark:border-neutral-800">

      <div>

        <h3 className="text-xs font-bold">
          {title}
        </h3>

        <p className="mt-1 text-[10px] text-slate-400 dark:text-neutral-500">
          {description}
        </p>

      </div>

      <div
        className={`flex h-6 w-11 items-center rounded-full p-1 ${
          enabled
            ? "justify-end bg-violet-600"
            : "bg-slate-300"
        }`}
      >

        <div className="h-4 w-4 rounded-full bg-white shadow-sm" />

      </div>

    </div>
  );
}


/* THEME BUTTON */

function ThemeButton({
  label,
  active,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl border px-4 py-3 text-xs font-bold transition-all ${
        active
          ? "border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-500/20"
          : "border-slate-200 bg-slate-50 text-slate-500 hover:border-violet-300 hover:text-violet-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
      }`}
    >
      {label}
    </button>
  );
}