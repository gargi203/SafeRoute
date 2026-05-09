import { useEffect, useState } from "react";

export default function SOSDemo() {

  const [holding, setHolding] = useState(false);

  const [countdown, setCountdown] = useState(3);

  const [sending, setSending] = useState(false);

  const [sent, setSent] = useState(false);

  // Countdown Logic
  useEffect(() => {

    let timer;

    if (holding && countdown > 0) {

      timer = setTimeout(() => {
        setCountdown(prev => prev - 1);
      }, 1000);

    }

    // Trigger SOS
    if (holding && countdown === 0) {

      triggerSOS();

    }

    return () => clearTimeout(timer);

  }, [holding, countdown]);

  // Start Holding
  function startHold() {

    if (sending || sent) return;

    setHolding(true);

  }

  // Cancel Hold
  function cancelHold() {

    if (!sending && !sent) {
      setHolding(false);
      setCountdown(3);
    }

  }

  // Trigger SOS
  function triggerSOS() {

    setHolding(false);

    setSending(true);

    // Fake API delay
    setTimeout(() => {

      setSending(false);

      setSent(true);

      // Reset after 5 sec
      setTimeout(() => {

        setSent(false);

        setCountdown(3);

      }, 5000);

    }, 2500);

  }

  return (
    <section className="px-6 md:px-12 py-24">

      <div className="max-w-5xl mx-auto bg-bg2 border border-white/10 rounded-[2rem] p-10 md:p-16">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>

            <p className="text-accent uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              EMERGENCY PROTECTION
            </p>

            <h2 className="font-syne text-5xl font-bold leading-tight mb-6">
              Your emergency system,
              <span className="text-accent"> always ready.</span>
            </h2>

            <p className="text-muted text-lg leading-relaxed mb-8">
              Hold the SOS button for 3 seconds to instantly:
            </p>

            <div className="flex flex-col gap-4">

              {[
                "Send live GPS location",
                "Alert trusted contacts",
                "Activate emergency monitoring",
                "Share real-time tracking",
              ].map((item, index) => (

                <div
                  key={index}
                  className="flex items-center gap-3"
                >

                  <div className="w-6 h-6 rounded-full bg-green/20 text-green flex items-center justify-center text-sm">
                    ✓
                  </div>

                  <p className="text-muted">
                    {item}
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* Right SOS UI */}
          <div className="flex flex-col items-center justify-center">

            {/* Outer Glow */}
            <div className="relative">

              {/* Pulse Rings */}
              {!sending && !sent && (
                <>
                  <div className="absolute inset-0 rounded-full bg-accent/20 animate-ping scale-110" />

                  <div className="absolute inset-0 rounded-full border border-accent/40 scale-125" />
                </>
              )}

              {/* Success Ring */}
              {sent && (
                <div className="absolute inset-0 rounded-full bg-green/20 animate-ping scale-125" />
              )}

              {/* SOS Button */}
              <button
                onMouseDown={startHold}
                onMouseUp={cancelHold}
                onMouseLeave={cancelHold}
                onTouchStart={startHold}
                onTouchEnd={cancelHold}
                className={`
                  relative z-10
                  w-52 h-52 rounded-full
                  flex flex-col items-center justify-center
                  transition-all duration-300
                  font-syne font-extrabold
                  shadow-2xl
                  ${
                    sent
                      ? "bg-green shadow-green/30"
                      : sending
                      ? "bg-yellow-500 shadow-yellow-500/30"
                      : "bg-accent shadow-accent/30 hover:scale-105"
                  }
                `}
              >

                {/* Default */}
                {!sending && !sent && (
                  <>
                    <span className="text-6xl">
                      🚨
                    </span>

                    <span className="text-3xl mt-2">
                      SOS
                    </span>

                    <span className="text-sm opacity-80 mt-2 font-medium">

                      {holding
                        ? `Hold... ${countdown}`
                        : "Hold for 3 seconds"}

                    </span>
                  </>
                )}

                {/* Sending */}
                {sending && (
                  <>
                    <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin mb-4" />

                    <span className="text-2xl">
                      Sending...
                    </span>

                    <span className="text-sm opacity-80 mt-2 font-medium">
                      Alerting emergency contacts
                    </span>
                  </>
                )}

                {/* Success */}
                {sent && (
                  <>
                    <span className="text-6xl">
                      ✓
                    </span>

                    <span className="text-2xl mt-3">
                      Alert Sent
                    </span>

                    <span className="text-sm opacity-80 mt-2 font-medium">
                      Contacts notified successfully
                    </span>
                  </>
                )}

              </button>

            </div>

            {/* Status Card */}
            <div className="mt-10 bg-black/20 border border-white/10 rounded-2xl px-6 py-5 w-full max-w-sm">

              <div className="flex items-center justify-between mb-4">

                <p className="text-sm text-muted">
                  System Status
                </p>

                <div className="flex items-center gap-2 text-green text-sm">

                  <span className="w-2 h-2 rounded-full bg-green animate-pulse" />

                  Active

                </div>

              </div>

              <div className="flex flex-col gap-3 text-sm">

                <div className="flex justify-between">
                  <span className="text-muted">
                    GPS Tracking
                  </span>

                  <span className="text-white">
                    Enabled
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted">
                    Trusted Contacts
                  </span>

                  <span className="text-white">
                    3 Connected
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted">
                    Emergency Network
                  </span>

                  <span className="text-white">
                    Online
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}