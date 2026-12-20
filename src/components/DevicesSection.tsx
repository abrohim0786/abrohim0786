import { useState } from 'react';
import { ArrowUpRight, Smartphone } from 'lucide-react';
import { DEVICES, type DeviceItem } from '../data/profile';

interface DevicesSectionProps {
  onSelectDevice: (device: DeviceItem) => void;
}

export function DevicesSection({ onSelectDevice }: DevicesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const photoDevices = DEVICES.filter((device) => device.image);
  const compactDevices = DEVICES.filter((device) => !device.image);

  return (
    <section id="devices" className="mx-auto max-w-6xl px-6 py-16 md:py-20 border-t border-[#222631]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#22D3EE]">Legacy Hardware Vault</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F6]">
            Device Trees &amp; Recovery Targets
          </h2>
        </div>
        <p className="text-sm text-[#9CA3B0] max-w-md">
          Archived hardware platforms maintained for TWRP, OrangeFox, kernel, and automated CI recovery builds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {photoDevices.map((device) => (
          <button
            key={device.id}
            type="button"
            onClick={() => onSelectDevice(device)}
            className="group text-left overflow-hidden rounded-2xl border border-[#222631] bg-[#0E1015] transition-colors duration-150 hover:border-[#3A4154] hover:bg-[#14171F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0C10]">
              {failedImages[device.id] || !device.image ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0E1015] to-[#07080A]">
                  <Smartphone className="h-8 w-8 text-[#22D3EE]/70" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#9CA3B0]">{device.codename}</span>
                </div>
              ) : (
                <img
                  src={device.image}
                  alt={`${device.name} (${device.codename}) hardware study`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [device.id]: true }))
                  }
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              )}
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F4F4F6]">
                    {device.name}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#9CA3B0]">
                    <span className="font-mono text-[#22D3EE]">{device.codename}</span>
                    <span aria-hidden="true">·</span>
                    <span>{device.platform}</span>
                    <span aria-hidden="true">·</span>
                    <span>{device.architecture}</span>
                  </p>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#9CA3B0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]"
                  aria-hidden="true"
                />
              </div>

              <p className="text-sm leading-relaxed text-[#9CA3B0]">{device.note}</p>
            </div>
          </button>
        ))}
      </div>

      {compactDevices.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-4">
          {compactDevices.map((device) => (
            <button
              key={device.id}
              type="button"
              onClick={() => onSelectDevice(device)}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#222631] bg-[#0E1015] p-6 text-left transition-colors duration-150 hover:border-[#3A4154] hover:bg-[#14171F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3B0]">
                  <span className="font-mono text-[#22D3EE]">{device.codename}</span>
                  <span aria-hidden="true">·</span>
                  <span>{device.platform}</span>
                  <span aria-hidden="true">·</span>
                  <span>{device.architecture}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#F4F4F6]">
                  {device.name}
                </h3>
                <p className="text-sm text-[#9CA3B0]">{device.note}</p>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[#9CA3B0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
