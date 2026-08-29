import {
  Lightbulb,
  Wifi,
  Plus,
  Power,
  Thermometer,
  ShieldCheck,
  LockKeyhole,
  Cpu,
  MapPin,
  CheckCircle2,
} from "lucide-react";

export default function Devices() {
  return (
    <div className="min-h-screen px-5 py-8 sm:px-8">

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-500">
              DEVICE MANAGEMENT
            </p>

            <h1 className="text-3xl font-bold tracking-tight">
              Smart Devices
            </h1>

            <p className="mt-2 max-w-xl text-sm text-slate-500 dark:text-neutral-400">
              Manage and monitor all connected devices in your smart home.
            </p>

          </div>

          <button className="flex w-fit items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-700">
            <Plus size={16} />
            Add Device
          </button>

        </div>


        {/* DEVICE SUMMARY */}

        <div className="mb-8 grid gap-4 sm:grid-cols-3">

          <SummaryCard
            icon={<Lightbulb size={19} />}
            title="Total Devices"
            value="1"
            text="Connected device"
          />

          <SummaryCard
            icon={<Wifi size={19} />}
            title="Online"
            value="1"
            text="Device online"
          />

          <SummaryCard
            icon={<Cpu size={19} />}
            title="Controller"
            value="ESP32"
            text="IoT controller"
          />

        </div>


        {/* CONNECTED DEVICES */}

        <section className="mb-8">

          <div className="mb-4">

            <h2 className="text-lg font-bold">
              Connected Devices
            </h2>

            <p className="mt-1 text-xs text-slate-400 dark:text-neutral-500">
              Physical devices currently connected to the system.
            </p>

          </div>


          {/* SMART BULB */}

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

            <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400">
                  <Lightbulb size={27} />
                </div>

                <div>

                  <div className="mb-1 flex items-center gap-2">

                    <h3 className="text-sm font-bold">
                      Living Room Smart Bulb
                    </h3>

                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-[8px] font-bold text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                      ONLINE
                    </span>

                  </div>

                  <p className="text-[10px] text-slate-400 dark:text-neutral-500">
                    Smart Lighting • ESP32 Controller
                  </p>

                </div>

              </div>


              {/* DEVICE DETAILS */}

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

                <DeviceInfo
                  icon={<MapPin size={13} />}
                  label="Location"
                  value="Living Room"
                />

                <DeviceInfo
                  icon={<Cpu size={13} />}
                  label="Controller"
                  value="ESP32"
                />

                <DeviceInfo
                  icon={<Wifi size={13} />}
                  label="Connection"
                  value="Wi-Fi"
                />

              </div>

            </div>


            {/* DEVICE CONTROL */}

            <div className="flex flex-col gap-4 border-t border-slate-100 bg-slate-50 px-6 py-5 dark:border-neutral-800 dark:bg-neutral-950/60 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="text-xs font-bold">
                  Device Control
                </p>

                <p className="mt-1 text-[10px] text-slate-400 dark:text-neutral-500">
                  Control the physical bulb connected to the ESP32.
                </p>

              </div>

              <button className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-700">

                <Power size={16} />

                Turn On

              </button>

            </div>

          </div>

        </section>


        {/* FUTURE DEVICES */}

        <section>

          <div className="mb-4">

            <h2 className="text-lg font-bold">
              Available for Expansion
            </h2>

            <p className="mt-1 text-xs text-slate-400 dark:text-neutral-500">
              Additional IoT devices that can be integrated into the system.
            </p>

          </div>


          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">


            <FutureDevice
              icon={<Thermometer size={23} />}
              title="Temperature Sensor"
              description="Monitor room temperature in real time."
            />


            <FutureDevice
              icon={<ShieldCheck size={23} />}
              title="Motion Sensor"
              description="Detect movement and improve home security."
            />


            <FutureDevice
              icon={<LockKeyhole size={23} />}
              title="Smart Door Lock"
              description="Control and monitor access to your home."
            />


            <FutureDevice
              icon={<Zap size={23} />}
              title="Smart Socket"
              description="Control electrical appliances remotely."
            />


            <FutureDevice
              icon={<Cpu size={23} />}
              title="Smart Fan"
              description="Automate fan operation using sensors."
            />


            <FutureDevice
              icon={<Lightbulb size={23} />}
              title="Smart Lighting"
              description="Create automated lighting scenes."
            />

          </div>

        </section>


        {/* SYSTEM NOTE */}

        <div className="mt-8 flex gap-3 rounded-2xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-900/30 dark:bg-violet-950/10">

          <CheckCircle2
            size={18}
            className="mt-0.5 shrink-0 text-violet-500"
          />

          <div>

            <p className="text-xs font-bold text-violet-700 dark:text-violet-400">
              IoT Expansion Ready
            </p>

            <p className="mt-1 text-[10px] leading-5 text-violet-600/70 dark:text-violet-400/60">
              The platform is designed to support multiple IoT devices.
              The current prototype uses an ESP32-controlled smart bulb,
              while additional sensors and appliances can be integrated
              in future implementations.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}


/* SUMMARY CARD */

function SummaryCard({
  icon,
  title,
  value,
  text,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400">
        {icon}
      </div>

      <p className="text-[10px] font-medium text-slate-400 dark:text-neutral-500">
        {title}
      </p>

      <div className="mt-1 flex items-end gap-2">

        <strong className="text-2xl font-bold">
          {value}
        </strong>

      </div>

      <p className="mt-1 text-[9px] text-slate-400 dark:text-neutral-600">
        {text}
      </p>

    </div>
  );
}


/* DEVICE INFO */

function DeviceInfo({
  icon,
  label,
  value,
}) {
  return (
    <div>

      <div className="mb-1 flex items-center gap-1 text-slate-400 dark:text-neutral-600">
        {icon}

        <span className="text-[8px] uppercase tracking-wider">
          {label}
        </span>
      </div>

      <p className="text-[10px] font-semibold">
        {value}
      </p>

    </div>
  );
}


/* FUTURE DEVICE */

function FutureDevice({
  icon,
  title,
  description,
}) {
  return (
    <div className="group rounded-2xl border border-dashed border-slate-300 bg-white p-5 transition hover:border-violet-400 hover:shadow-lg hover:shadow-violet-500/5 dark:border-neutral-800 dark:bg-[#0d0d0d] dark:hover:border-violet-800">

      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition group-hover:bg-violet-100 group-hover:text-violet-600 dark:bg-neutral-900 dark:text-neutral-500 dark:group-hover:bg-violet-950/40 dark:group-hover:text-violet-400">
        {icon}
      </div>

      <h3 className="text-xs font-bold">
        {title}
      </h3>

      <p className="mt-2 text-[10px] leading-5 text-slate-400 dark:text-neutral-500">
        {description}
      </p>

      <div className="mt-4">

        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[8px] font-bold text-slate-400 dark:bg-neutral-900 dark:text-neutral-600">
          FUTURE DEVICE
        </span>

      </div>

    </div>
  );
}


/* ZAP ICON */

function Zap({ size = 23 }) {
  return <ZapIcon size={size} />;
}

function ZapIcon({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}