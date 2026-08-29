import {
  Activity as ActivityIcon,
  Lightbulb,
  Power,
  Wifi,
  ShieldCheck,
  Zap,
  Clock3,
  CheckCircle2,
  Info,
} from "lucide-react";

export default function Activity() {
  return (
    <div className="min-h-screen px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-500">
            SYSTEM ACTIVITY
          </p>

          <h1 className="text-3xl font-bold tracking-tight">
            Activity Log
          </h1>

          <p className="mt-2 max-w-xl text-sm text-slate-500 dark:text-neutral-400">
            View recent events and activities from your smart
            home system.
          </p>
        </div>


        {/* ACTIVITY SUMMARY */}

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <Summary
            icon={<ActivityIcon size={19} />}
            title="Today's Events"
            value="12"
          />

          <Summary
            icon={<Power size={19} />}
            title="Device Actions"
            value="7"
          />

          <Summary
            icon={<Wifi size={19} />}
            title="Connections"
            value="3"
          />

          <Summary
            icon={<ShieldCheck size={19} />}
            title="Security Events"
            value="2"
          />

        </div>


        {/* LIVE STATUS */}

        <section className="mb-6 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900/30 dark:bg-emerald-950/10">

          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <ActivityIcon size={20} />
            </div>

            <div className="flex-1">

              <h2 className="text-sm font-bold text-emerald-800 dark:text-emerald-400">
                Live Monitoring Active
              </h2>

              <p className="mt-1 text-[10px] text-emerald-700/70 dark:text-emerald-500/60">
                The system is monitoring connected IoT devices.
              </p>

            </div>

            <span className="flex items-center gap-2 rounded-full bg-white px-3 py-2 dark:bg-neutral-900">

              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />

              <span className="text-[8px] font-bold text-emerald-600 dark:text-emerald-400">
                LIVE
              </span>

            </span>

          </div>

        </section>


        {/* ACTIVITY LOG */}

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

          <div className="mb-7 flex items-center justify-between">

            <div>

              <h2 className="text-lg font-bold">
                Recent Activity
              </h2>

              <p className="mt-1 text-xs text-slate-400 dark:text-neutral-500">
                Latest events recorded by the smart home system.
              </p>

            </div>

            <Clock3
              size={19}
              className="text-violet-500"
            />

          </div>


          <div className="relative">

            {/* TIMELINE */}

            <div className="absolute left-[17px] top-3 bottom-3 w-px bg-slate-200 dark:bg-neutral-800" />


            <div className="space-y-7">

              <ActivityItem
                icon={<Power size={15} />}
                title="Smart Bulb turned ON"
                description="Living Room Smart Bulb"
                time="Just now"
                type="device"
              />

              <ActivityItem
                icon={<Wifi size={15} />}
                title="IoT controller connected"
                description="ESP32 controller is online"
                time="5 minutes ago"
                type="network"
              />

              <ActivityItem
                icon={<ShieldCheck size={15} />}
                title="Security check completed"
                description="No security threats detected"
                time="18 minutes ago"
                type="security"
              />

              <ActivityItem
                icon={<Zap size={15} />}
                title="Energy monitoring started"
                description="Energy usage monitoring is active"
                time="32 minutes ago"
                type="energy"
              />

              <ActivityItem
                icon={<Lightbulb size={15} />}
                title="Smart Bulb connected"
                description="Living Room device registered"
                time="Today, 8:20 AM"
                type="device"
              />

              <ActivityItem
                icon={<Info size={15} />}
                title="Smart Home system initialized"
                description="IoT automation platform started"
                time="Today, 8:00 AM"
                type="system"
              />

            </div>

          </div>

        </section>


        {/* FUTURE AUTOMATION */}

        <section className="mt-6 rounded-3xl border border-dashed border-violet-300 bg-violet-50 p-6 dark:border-violet-900/30 dark:bg-violet-950/10">

          <div className="flex gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Zap size={19} />
            </div>

            <div>

              <h2 className="text-sm font-bold text-violet-800 dark:text-violet-400">
                Automation Ready
              </h2>

              <p className="mt-2 text-xs leading-6 text-violet-700/70 dark:text-violet-400/60">
                Future versions of the system can automatically
                trigger devices based on time, temperature,
                motion, security events and other sensor data.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">

                <span className="rounded-full bg-white px-3 py-2 text-[9px] font-bold text-violet-600 dark:bg-neutral-900 dark:text-violet-400">
                  SCHEDULED ACTIONS
                </span>

                <span className="rounded-full bg-white px-3 py-2 text-[9px] font-bold text-violet-600 dark:bg-neutral-900 dark:text-violet-400">
                  SENSOR TRIGGERS
                </span>

                <span className="rounded-full bg-white px-3 py-2 text-[9px] font-bold text-violet-600 dark:bg-neutral-900 dark:text-violet-400">
                  SMART SCENES
                </span>

              </div>

            </div>

          </div>

        </section>

      </div>
    </div>
  );
}


/* SUMMARY CARD */

function Summary({
  icon,
  title,
  value,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400">
        {icon}
      </div>

      <p className="text-[10px] text-slate-400 dark:text-neutral-500">
        {title}
      </p>

      <strong className="mt-1 block text-2xl">
        {value}
      </strong>

    </div>
  );
}


/* ACTIVITY ITEM */

function ActivityItem({
  icon,
  title,
  description,
  time,
  type,
}) {

  const iconStyle = {
    device:
      "bg-violet-100 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400",

    network:
      "bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400",

    security:
      "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400",

    energy:
      "bg-orange-100 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400",

    system:
      "bg-slate-100 text-slate-600 dark:bg-neutral-900 dark:text-neutral-400",
  };


  return (
    <div className="relative flex gap-4">

      <div
        className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${iconStyle[type]}`}
      >
        {icon}
      </div>

      <div className="flex flex-1 flex-col gap-1 pb-1 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <p className="text-xs font-bold">
            {title}
          </p>

          <p className="mt-1 text-[9px] text-slate-400 dark:text-neutral-500">
            {description}
          </p>

        </div>

        <span className="text-[9px] text-slate-400 dark:text-neutral-600">
          {time}
        </span>

      </div>

    </div>
  );
}