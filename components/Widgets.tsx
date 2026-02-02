import React, { useState, useEffect } from 'react';
import { Cloud, Wifi, Battery, BatteryCharging, Zap, Copy, Check, Calendar, AlertCircle } from 'lucide-react';
import { WeatherData } from '../types';

const Widgets: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [battery, setBattery] = useState<{ level: number; charging: boolean } | null>(null);
  const [networkSpeed, setNetworkSpeed] = useState<string>('Online');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // 1. Weather Logic
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const res = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
            );
            if (!res.ok) throw new Error('Weather API failed');
            const data = await res.json();
            setWeather({
              temperature: data.current_weather.temperature,
              code: data.current_weather.weathercode,
            });
          } catch (e) {
            console.warn("Weather widget error:", e);
            // Non-critical: UI will show '--'
          }
        }, 
        (err) => {
           console.warn("Geolocation denied or error:", err);
           // Handle specific permission denied if needed, otherwise silent fail
        }
      );
    }

    // 2. Battery Logic (Defensive)
    const getBatteryStatus = async () => {
      try {
        // @ts-ignore - Check if getBattery exists before calling
        if (typeof navigator !== 'undefined' && typeof navigator.getBattery === 'function') {
          // @ts-ignore
          const bat = await navigator.getBattery();
          const updateBattery = () => {
            setBattery({
              level: Math.round(bat.level * 100),
              charging: bat.charging
            });
          };
          updateBattery();
          bat.addEventListener('levelchange', updateBattery);
          bat.addEventListener('chargingchange', updateBattery);
        } else {
            // Fallback for browsers without Battery API (like Safari/Firefox)
            setBattery(null); 
        }
      } catch (e) {
        console.warn("Battery status not available", e);
      }
    };
    getBatteryStatus();

    // 3. Network Logic (Defensive)
    try {
        // @ts-ignore
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        if (conn) {
            const updateNet = () => {
                // Downlink is in megabits per second
                const speed = conn.downlink ? `${conn.downlink} Mbps` : (conn.effectiveType || 'Online');
                setNetworkSpeed(speed);
            };
            updateNet();
            conn.addEventListener('change', updateNet);
        }
    } catch (e) {
        console.warn("Network status not available", e);
    }

  }, []);

  const handleCopyTimestamp = async () => {
    try {
      await navigator.clipboard.writeText(new Date().toISOString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
        console.error("Clipboard failed", e);
    }
  };

  const WidgetCard: React.FC<{ children: React.ReactNode; colorClass: string }> = ({ children, colorClass }) => (
    <div className={`ios-glass p-5 rounded-[26px] flex flex-col justify-between h-32 relative overflow-hidden group hover:bg-white/5 transition-colors`}>
      {children}
    </div>
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {/* Weather Widget */}
      <WidgetCard colorClass="text-blue-400">
        <div className="flex justify-between items-start">
            <div className="p-2 bg-blue-500/20 rounded-full text-blue-400">
                <Cloud size={20} />
            </div>
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Weather</span>
        </div>
        <div>
          <p className="text-3xl font-semibold text-white tracking-tight font-display">
            {weather ? `${Math.round(weather.temperature)}°` : '--'}
          </p>
          <p className="text-xs text-slate-400 mt-1">Local Forecast</p>
        </div>
      </WidgetCard>

      {/* Network Widget */}
      <WidgetCard colorClass="text-emerald-400">
        <div className="flex justify-between items-start">
            <div className="p-2 bg-emerald-500/20 rounded-full text-emerald-400">
                <Wifi size={20} />
            </div>
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Network</span>
        </div>
        <div>
            <p className="text-xl font-semibold text-white tracking-tight truncate font-display">
                {networkSpeed}
            </p>
            <p className="text-xs text-slate-400 mt-1">Connection</p>
        </div>
      </WidgetCard>

      {/* Battery Widget */}
      <WidgetCard colorClass="text-green-400">
        <div className="flex justify-between items-start">
            <div className={`p-2 rounded-full ${battery?.charging ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                {battery?.charging ? <BatteryCharging size={20} /> : <Battery size={20} />}
            </div>
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Power</span>
        </div>
        <div>
            <p className="text-3xl font-semibold text-white tracking-tight font-display">
                {battery ? `${battery.level}%` : 'Desktop'}
            </p>
            <p className="text-xs text-slate-400 mt-1">{battery?.charging ? 'Charging' : (battery ? 'On Battery' : 'Plugged In')}</p>
        </div>
      </WidgetCard>

      {/* Timestamp Widget */}
      <button onClick={handleCopyTimestamp} className="text-left w-full h-full">
        <WidgetCard colorClass="text-purple-400">
            <div className="flex justify-between items-start">
                <div className={`p-2 rounded-full transition-colors ${copied ? 'bg-green-500/20 text-green-400' : 'bg-purple-500/20 text-purple-400'}`}>
                    {copied ? <Check size={20} /> : <Calendar size={20} />}
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">ISO Time</span>
            </div>
            <div>
                <p className="text-lg font-mono font-medium text-white tracking-tight truncate opacity-80">
                    {copied ? 'Copied!' : 'Copy Now'}
                </p>
                <p className="text-[10px] text-slate-400 mt-1 font-mono truncate">
                    {new Date().toISOString().split('T')[0]}
                </p>
            </div>
        </WidgetCard>
      </button>
    </div>
  );
};

export default Widgets;