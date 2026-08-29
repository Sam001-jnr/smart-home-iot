import {
  Lightbulb,
  Thermometer,
  ShieldCheck,
  Wifi,
  Activity,
  Zap,
  Power,
  ArrowUpRight,
} from "lucide-react";


export default function Dashboard({
  bulbOn,
  toggleBulb,
  loading,
}) {

  return (

    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">

      {/* =====================================
          PAGE HEADER
      ====================================== */}

      <section className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">

        <div>

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
            Smart Home IoT System
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Welcome to your Smart Home
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Control connected devices, monitor your home,
            and manage your IoT system from one place.
          </p>

        </div>


        {/* SYSTEM STATUS */}

        <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3">

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
            <Wifi size={17} />
          </div>

          <div>

            <p className="text-xs font-bold text-emerald-800">
              System Online
            </p>

            <p className="text-[10px] text-emerald-600">
              IoT controller connected
            </p>

          </div>

        </div>

      </section>


      {/* =====================================
          STAT CARDS
      ====================================== */}

      <section className="mb-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">


        {/* DEVICES */}

        <StatCard
          icon={<Lightbulb size={19} />}
          title="Connected Devices"
          value="1"
          description="Physical device"
          iconClass="bg-violet-50 text-violet-600"
        />


        {/* CONNECTION */}

        <StatCard
          icon={<Wifi size={19} />}
          title="IoT Connection"
          value="Online"
          description="ESP32 ready"
          iconClass="bg-emerald-50 text-emerald-600"
        />


        {/* ENERGY */}

        <StatCard
          icon={<Zap size={19} />}
          title="Energy Today"
          value="8.4 kWh"
          description="Estimated usage"
          iconClass="bg-amber-50 text-amber-600"
        />


        {/* TEMPERATURE */}

        <StatCard
          icon={<Thermometer size={19} />}
          title="Temperature"
          value="24°C"
          description="Sensor coming soon"
          iconClass="bg-sky-50 text-sky-600"
        />

      </section>


      {/* =====================================
          SMART BULB SECTION
      ====================================== */}

      <section className="mb-7 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

        {/* SECTION HEADER */}

        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">

          <div>

            <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Physical IoT Device
            </p>

            <h2 className="text-lg font-bold text-slate-900">
              Connected Device
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Your physical smart-home prototype
            </p>

          </div>


          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-[9px] font-bold tracking-wider text-slate-500">

            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

            PHYSICAL DEVICE

          </span>

        </div>


        {/* DEVICE */}

        <div className="grid gap-8 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">


          {/* DEVICE INFORMATION */}

          <div className="flex items-center gap-5">

            <div
              className={`
                flex h-24 w-24 shrink-0
                items-center justify-center
                rounded-3xl
                border
                transition-all duration-300
                ${
                  bulbOn
                    ? "border-amber-200 bg-amber-50 text-amber-500 shadow-lg shadow-amber-100"
                    : "border-slate-200 bg-slate-50 text-slate-400"
                }
              `}
            >

              <Lightbulb
                size={48}
                strokeWidth={1.5}
              />

            </div>


            <div>

              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                IoT Lighting
              </p>

              <h3 className="text-xl font-bold text-slate-900">
                Living Room Smart Bulb
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                ESP32 Controller
              </p>


              <div className="mt-4 flex items-center gap-2">

                <span
                  className={`
                    h-2 w-2 rounded-full
                    ${
                      bulbOn
                        ? "bg-amber-500"
                        : "bg-slate-300"
                    }
                  `}
                />

                <span className="text-xs font-semibold text-slate-600">

                  {bulbOn
                    ? "Bulb is ON"
                    : "Bulb is OFF"}

                </span>

              </div>

            </div>

          </div>


          {/* POWER CONTROL */}

          <div className="flex items-center justify-between gap-5 rounded-2xl bg-slate-50 p-5 md:min-w-[190px] md:flex-col md:justify-center">

            <div className="text-left md:text-center">

              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Power
              </p>

              <p
                className={`
                  mt-1 text-lg font-bold
                  ${
                    bulbOn
                      ? "text-amber-600"
                      : "text-slate-500"
                  }
                `}
              >
                {loading
                  ? "..."
                  : bulbOn
                  ? "ON"
                  : "OFF"}
              </p>

            </div>


            <button
              onClick={toggleBulb}
              disabled={loading}
              aria-label="Toggle smart bulb"
              className={`
                flex h-14 w-14
                items-center justify-center
                rounded-2xl
                border
                transition-all duration-200
                disabled:cursor-not-allowed
                disabled:opacity-50
                ${
                  bulbOn
                    ? "border-amber-300 bg-amber-500 text-white shadow-lg shadow-amber-200 hover:bg-amber-600"
                    : "border-slate-200 bg-white text-slate-500 shadow-sm hover:border-slate-300 hover:bg-slate-100"
                }
              `}
            >

              <Power size={24} />

            </button>

          </div>

        </div>

      </section>


      {/* =====================================
          LOWER GRID
      ====================================== */}

      <section className="grid gap-6 lg:grid-cols-2">


        {/* ENERGY */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-6 flex items-center justify-between">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Monitoring
              </p>

              <h2 className="mt-1 text-lg font-bold text-slate-900">
                Energy Overview
              </h2>

            </div>


            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Zap size={18} />
            </div>

          </div>


          <div className="rounded-2xl bg-slate-50 p-5">

            <div className="mb-5 flex items-end justify-between">

              <div>

                <p className="text-xs text-slate-400">
                  Today's estimated usage
                </p>

                <p className="mt-1 text-2xl font-bold text-slate-900">
                  8.4
                  <span className="ml-1 text-sm font-medium text-slate-400">
                    kWh
                  </span>
                </p>

              </div>

              <span className="text-xs font-semibold text-emerald-600">
                ↓ 12%
              </span>

            </div>


            <div className="flex h-24 items-end gap-2">

              {[35, 52, 42, 68, 48, 76, 60].map(
                (height, index) => (

                  <div
                    key={index}
                    className="flex flex-1 items-end"
                  >

                    <div
                      style={{
                        height: `${height}%`,
                      }}
                      className="w-full rounded-t-lg bg-slate-300 transition-all hover:bg-slate-400"
                    />

                  </div>

                )
              )}

            </div>

          </div>

        </div>


        {/* FUTURE DEVICES */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-6 flex items-center justify-between">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Expansion
              </p>

              <h2 className="mt-1 text-lg font-bold text-slate-900">
                Future IoT Devices
              </h2>

            </div>


            <ArrowUpRight
              size={18}
              className="text-slate-400"
            />

          </div>


          <div className="grid gap-3 sm:grid-cols-2">


            <FutureDevice
              icon={<Thermometer size={19} />}
              title="Temperature Sensor"
              description="Environmental monitoring"
            />


            <FutureDevice
              icon={<Activity size={19} />}
              title="Motion Sensor"
              description="Movement detection"
            />


            <FutureDevice
              icon={<ShieldCheck size={19} />}
              title="Security System"
              description="Smart home protection"
            />


            <FutureDevice
              icon={<Zap size={19} />}
              title="Smart Appliances"
              description="Automated appliances"
            />

          </div>

        </div>

      </section>


      {/* =====================================
          PROJECT INFORMATION
      ====================================== */}

      <section className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6">

        <div className="flex gap-4">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
            <ShieldCheck size={19} />
          </div>

          <div>

            <h3 className="text-sm font-bold text-slate-700">
              Smart Home IoT Architecture
            </h3>

            <p className="mt-1 max-w-3xl text-xs leading-5 text-slate-400">
              This system demonstrates how an Internet of Things
              architecture can connect a web application to
              physical devices. Additional sensors and smart
              appliances can be integrated into the system in
              the future.
            </p>

          </div>

        </div>

      </section>

    </div>
  );
}


/* ==========================================
   STAT CARD
========================================== */

function StatCard({
  icon,
  title,
  value,
  description,
  iconClass,
}) {
  return (

    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

      <div className="mb-4 flex items-center justify-between">

        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>

      </div>


      <p className="text-[10px] font-medium text-slate-400">
        {title}
      </p>

      <p className="mt-1 text-xl font-bold tracking-tight text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-[10px] text-slate-400">
        {description}
      </p>

    </div>

  );
}


/* ==========================================
   FUTURE DEVICE
========================================== */

function FutureDevice({
  icon,
  title,
  description,
}) {
  return (

    <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition hover:border-slate-200 hover:bg-white">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
        {icon}
      </div>

      <div>

        <p className="text-xs font-semibold text-slate-700">
          {title}
        </p>

        <p className="mt-1 text-[9px] text-slate-400">
          {description}
        </p>

      </div>

    </div>

  );
}