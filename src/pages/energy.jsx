import {
  Zap,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  Clock3,
  Wallet,
  BarChart3,
  Activity,
} from "lucide-react";

export default function Energy() {
  return (
    <div className="min-h-screen px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-500">
            ENERGY MANAGEMENT
          </p>

          <h1 className="text-3xl font-bold tracking-tight">
            Energy Monitor
          </h1>

          <p className="mt-2 max-w-xl text-sm text-slate-500 dark:text-neutral-400">
            Monitor electricity consumption and estimate your smart
            home's energy usage.
          </p>
        </div>


        {/* TOP STATS */}

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <EnergyStat
            icon={<Zap size={19} />}
            title="Today's Usage"
            value="4.8 kWh"
            text="+8.2% from yesterday"
            positive={false}
          />

          <EnergyStat
            icon={<Wallet size={19} />}
            title="Estimated Cost"
            value="₦302"
            text="Today's electricity cost"
          />

          <EnergyStat
            icon={<TrendingDown size={19} />}
            title="Energy Saved"
            value="12%"
            text="Compared with average"
            positive
          />

          <EnergyStat
            icon={<Activity size={19} />}
            title="Current Power"
            value="63 W"
            text="Live estimated usage"
          />

        </div>


        {/* CHART */}

        <section className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-lg font-bold">
                Energy Consumption
              </h2>

              <p className="mt-1 text-xs text-slate-400 dark:text-neutral-500">
                Electricity usage over the past 7 days.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-violet-50 px-3 py-2 dark:bg-violet-950/30">

              <BarChart3
                size={15}
                className="text-violet-500"
              />

              <span className="text-[9px] font-bold text-violet-600 dark:text-violet-400">
                WEEKLY VIEW
              </span>

            </div>

          </div>


          {/* SIMPLE GRAPH */}

          <div className="relative h-64">

            {/* GRID */}

            <div className="absolute inset-0 flex flex-col justify-between">

              <div className="border-t border-dashed border-slate-200 dark:border-neutral-800" />

              <div className="border-t border-dashed border-slate-200 dark:border-neutral-800" />

              <div className="border-t border-dashed border-slate-200 dark:border-neutral-800" />

              <div className="border-t border-dashed border-slate-200 dark:border-neutral-800" />

              <div className="border-t border-dashed border-slate-200 dark:border-neutral-800" />

            </div>


            {/* BARS */}

            <div className="absolute inset-0 flex items-end justify-around px-2 pb-7">

              <EnergyBar day="Mon" value="42%" />

              <EnergyBar day="Tue" value="55%" />

              <EnergyBar day="Wed" value="48%" />

              <EnergyBar day="Thu" value="72%" />

              <EnergyBar day="Fri" value="63%" />

              <EnergyBar day="Sat" value="82%" active />

              <EnergyBar day="Sun" value="58%" />

            </div>

          </div>

        </section>


        {/* DEVICE CONSUMPTION */}

        <section className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

          <div className="mb-6">

            <h2 className="text-lg font-bold">
              Device Consumption
            </h2>

            <p className="mt-1 text-xs text-slate-400 dark:text-neutral-500">
              Estimated energy usage by connected device.
            </p>

          </div>


          <div className="space-y-5">

            <DeviceEnergy
              icon={<Lightbulb size={18} />}
              name="Living Room Smart Bulb"
              usage="4.8 kWh"
              percentage="68%"
            />

            <DeviceEnergy
              icon={<Clock3 size={18} />}
              name="Future Smart Appliance"
              usage="0 kWh"
              percentage="0%"
            />

            <DeviceEnergy
              icon={<Activity size={18} />}
              name="Future Sensor Network"
              usage="0 kWh"
              percentage="0%"
            />

          </div>

        </section>


        {/* COST INFORMATION */}

        <section className="rounded-3xl border border-violet-200 bg-violet-50 p-6 dark:border-violet-900/30 dark:bg-violet-950/10">

          <div className="flex gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Wallet size={19} />
            </div>

            <div>

              <h2 className="text-sm font-bold text-violet-800 dark:text-violet-400">
                Electricity Cost Estimation
              </h2>

              <p className="mt-2 text-xs leading-6 text-violet-700/70 dark:text-violet-400/60">
                The energy monitor can estimate electricity costs
                using the configured electricity tariff. This allows
                homeowners to understand how much their connected
                devices consume over time.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">

                <span className="rounded-full bg-white px-3 py-2 text-[9px] font-bold text-violet-600 dark:bg-neutral-900 dark:text-violet-400">
                  TARIFF: ₦63/kWh
                </span>

                <span className="rounded-full bg-white px-3 py-2 text-[9px] font-bold text-violet-600 dark:bg-neutral-900 dark:text-violet-400">
                  MONITORING ACTIVE
                </span>

              </div>

            </div>

          </div>

        </section>

      </div>
    </div>
  );
}


/* ENERGY STAT */

function EnergyStat({
  icon,
  title,
  value,
  text,
  positive,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#111111]">

      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400">
        {icon}
      </div>

      <p className="text-[10px] font-medium text-slate-400 dark:text-neutral-500">
        {title}
      </p>

      <h3 className="mt-1 text-2xl font-bold">
        {value}
      </h3>

      <div className="mt-2 flex items-center gap-1">

        {positive ? (
          <TrendingDown
            size={11}
            className="text-emerald-500"
          />
        ) : (
          <TrendingUp
            size={11}
            className="text-orange-500"
          />
        )}

        <span
          className={`text-[9px] ${
            positive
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


/* ENERGY BAR */

function EnergyBar({
  day,
  value,
  active,
}) {
  return (
    <div className="flex h-full flex-1 flex-col items-center justify-end gap-2">

      <div className="relative flex h-[85%] w-full max-w-8 items-end">

        <div
          className={`w-full rounded-t-lg transition-all ${
            active
              ? "bg-violet-500"
              : "bg-violet-200 dark:bg-violet-950"
          }`}
          style={{
            height: value,
          }}
        />

      </div>

      <span className="text-[9px] text-slate-400 dark:text-neutral-600">
        {day}
      </span>

    </div>
  );
}


/* DEVICE ENERGY */

function DeviceEnergy({
  icon,
  name,
  usage,
  percentage,
}) {
  return (
    <div>

      <div className="mb-2 flex items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400">
            {icon}
          </div>

          <div>

            <p className="text-xs font-bold">
              {name}
            </p>

            <p className="mt-1 text-[9px] text-slate-400 dark:text-neutral-600">
              {usage}
            </p>

          </div>

        </div>

        <span className="text-[10px] font-bold text-violet-600 dark:text-violet-400">
          {percentage}
        </span>

      </div>


      <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-neutral-900">

        <div
          className="h-full rounded-full bg-violet-500"
          style={{
            width: percentage,
          }}
        />

      </div>

    </div>
  );
}