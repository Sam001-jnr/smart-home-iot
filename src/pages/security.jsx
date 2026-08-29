import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  Activity,
  Wifi,
  Eye,
  DoorOpen,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

export default function Security() {
  return (
    <div className="min-h-screen px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-500">
            HOME SECURITY
          </p>

          <h1 className="text-3xl font-bold tracking-tight">
            Security Center
          </h1>

          <p className="mt-2 max-w-xl text-sm text-slate-500 dark:text-neutral-400">
            Monitor the security status of your smart home and
            connected security devices.
          </p>
        </div>


        {/* SECURITY STATUS */}

        <section className="mb-6 overflow-hidden rounded-3xl border border-emerald-200 bg-emerald-50 dark:border-emerald-900/30 dark:bg-emerald-950/10">

          <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
                <ShieldCheck size={28} />
              </div>

              <div>

                <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  SECURITY STATUS
                </p>

                <h2 className="mt-1 text-xl font-bold text-emerald-800 dark:text-emerald-400">
                  Home is Protected
                </h2>

                <p className="mt-1 text-[10px] text-emerald-600/70 dark:text-emerald-500/60">
                  No security threats detected.
                </p>

              </div>

            </div>


            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 dark:bg-neutral-900">

              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />

              <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                SYSTEM SECURE
              </span>

            </div>

          </div>

        </section>


        {/* SECURITY STATS */}

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <SecurityStat
            icon={<ShieldCheck size={19} />}
            title="Security Status"
            value="Secure"
            text="No threats detected"
            good
          />

          <SecurityStat
            icon={<Wifi size={19} />}
            title="Network"
            value="Protected"
            text="IoT network online"
            good
          />

          <SecurityStat
            icon={<Eye size={19} />}
            title="Motion"
            value="Clear"
            text="No movement detected"
            good
          />

          <SecurityStat
            icon={<Lock size={19} />}
            title="Doors"
            value="Locked"
            text="All monitored doors"
            good
          />

        </div>


        {/* SECURITY DEVICES */}

        <section className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

          <div className="mb-6">

            <h2 className="text-lg font-bold">
              Security Devices
            </h2>

            <p className="mt-1 text-xs text-slate-400 dark:text-neutral-500">
              Security devices connected to your smart home.
            </p>

          </div>


          <div className="space-y-4">

            <SecurityDevice
              icon={<Wifi size={20} />}
              name="IoT Network"
              description="ESP32 communication network"
              status="Protected"
              connected
            />

            <SecurityDevice
              icon={<Eye size={20} />}
              name="Motion Sensor"
              description="Detect movement around the home"
              status="Coming Soon"
            />

            <SecurityDevice
              icon={<DoorOpen size={20} />}
              name="Smart Door Lock"
              description="Monitor and control door access"
              status="Coming Soon"
            />

          </div>

        </section>


        {/* SECURITY ACTIVITY */}

        <section className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

          <div className="mb-6 flex items-center justify-between">

            <div>

              <h2 className="text-lg font-bold">
                Security Activity
              </h2>

              <p className="mt-1 text-xs text-slate-400 dark:text-neutral-500">
                Recent security events.
              </p>

            </div>

            <Activity
              size={19}
              className="text-violet-500"
            />

          </div>


          <div className="space-y-4">

            <SecurityEvent
              icon={<CheckCircle2 size={16} />}
              title="System security check completed"
              time="Just now"
              good
            />

            <SecurityEvent
              icon={<Wifi size={16} />}
              title="IoT controller connected"
              time="5 minutes ago"
              good
            />

            <SecurityEvent
              icon={<ShieldCheck size={16} />}
              title="Home security monitoring active"
              time="Today"
              good
            />

          </div>

        </section>


        {/* FUTURE SECURITY */}

        <section className="rounded-3xl border border-dashed border-violet-300 bg-violet-50 p-6 dark:border-violet-900/30 dark:bg-violet-950/10">

          <div className="flex gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white">
              <ShieldAlert size={19} />
            </div>

            <div>

              <h2 className="text-sm font-bold text-violet-800 dark:text-violet-400">
                Expandable Security System
              </h2>

              <p className="mt-2 text-xs leading-6 text-violet-700/70 dark:text-violet-400/60">
                The smart home architecture can support motion
                sensors, door sensors, smart locks, cameras and
                other security devices as the system expands.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">

                <span className="rounded-full bg-white px-3 py-2 text-[9px] font-bold text-violet-600 dark:bg-neutral-900 dark:text-violet-400">
                  MOTION DETECTION
                </span>

                <span className="rounded-full bg-white px-3 py-2 text-[9px] font-bold text-violet-600 dark:bg-neutral-900 dark:text-violet-400">
                  SMART LOCKS
                </span>

                <span className="rounded-full bg-white px-3 py-2 text-[9px] font-bold text-violet-600 dark:bg-neutral-900 dark:text-violet-400">
                  ALERT SYSTEM
                </span>

              </div>

            </div>

          </div>

        </section>

      </div>
    </div>
  );
}


/* SECURITY STAT */

function SecurityStat({
  icon,
  title,
  value,
  text,
  good,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400">
        {icon}
      </div>

      <p className="text-[10px] font-medium text-slate-400 dark:text-neutral-500">
        {title}
      </p>

      <h3 className="mt-1 text-xl font-bold">
        {value}
      </h3>

      <div className="mt-2 flex items-center gap-1.5">

        <span
          className={`h-1.5 w-1.5 rounded-full ${
            good ? "bg-emerald-500" : "bg-orange-500"
          }`}
        />

        <span
          className={`text-[9px] ${
            good
              ? "text-emerald-500"
              : "text-orange-500"
          }`}
        >
          {text}
        </span>

      </div>

    </div>
  );
}


/* SECURITY DEVICE */

function SecurityDevice({
  icon,
  name,
  description,
  status,
  connected,
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 p-4 dark:border-neutral-800 sm:flex-row sm:items-center">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-neutral-900 dark:text-neutral-400">
        {icon}
      </div>

      <div className="flex-1">

        <h3 className="text-xs font-bold">
          {name}
        </h3>

        <p className="mt-1 text-[9px] text-slate-400 dark:text-neutral-500">
          {description}
        </p>

      </div>

      <span
        className={`flex w-fit items-center gap-1.5 rounded-full px-3 py-2 text-[8px] font-bold ${
          connected
            ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400"
            : "bg-slate-100 text-slate-400 dark:bg-neutral-900 dark:text-neutral-600"
        }`}
      >

        {connected && (
          <CheckCircle2 size={10} />
        )}

        {status}

      </span>

    </div>
  );
}


/* SECURITY EVENT */

function SecurityEvent({
  icon,
  title,
  time,
  good,
}) {
  return (
    <div className="flex items-center gap-3">

      <div
        className={`flex h-9 w-9 items-center justify-center rounded-full ${
          good
            ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400"
            : "bg-orange-100 text-orange-600"
        }`}
      >
        {icon}
      </div>

      <div className="flex-1">

        <p className="text-xs font-medium">
          {title}
        </p>

        <p className="mt-1 text-[9px] text-slate-400 dark:text-neutral-600">
          {time}
        </p>

      </div>

    </div>
  );
}