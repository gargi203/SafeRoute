import Navbar from "../components/Navbar";
import { Navigate } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
    async function triggerSOS() {

  try {

    await axios.post(
      "http://localhost:8000/api/sos",
      {
        userId: user._id,
        location: "VIT Bhopal",
      }
    );

    alert("SOS Alert Sent Successfully 🚨");

  } catch (error) {

    console.log(error);

    alert("Failed to send SOS");

  }

}

  // Get logged in user
  const user = JSON.parse(
    localStorage.getItem("saferoute-user")
  );

  // Protect Route
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Demo contacts
  const contacts = [
    {
      name: "Mom",
      phone: "+91 9876543210",
    },
    {
      name: "Priya",
      phone: "+91 9123456780",
    },
    {
      name: "Riya",
      phone: "+91 9988776655",
    },
  ];

  // Demo alerts
  const alerts = [
    {
      title: "SOS Triggered",
      time: "2 hours ago",
      status: "Resolved",
    },
    {
      title: "Unsafe Zone Warning",
      time: "Yesterday",
      status: "Avoided",
    },
    {
      title: "Live Tracking Started",
      time: "2 days ago",
      status: "Completed",
    },
  ];

  return (
    <main className="min-h-screen bg-bg text-white">

      <Navbar />

      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12">

        {/* Header */}
        <div className="mb-12">

          <p className="text-accent uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            DASHBOARD
          </p>

          <h1 className="font-syne text-5xl font-extrabold mb-4">
            Welcome back, {user.name} 👋
          </h1>

          <p className="text-muted text-lg">
            Monitor your safety activity and emergency systems.
          </p>

        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

          {/* Safety Score */}
          <div className="bg-bg2 border border-white/10 rounded-3xl p-8">

            <p className="text-muted text-sm mb-3">
              Safety Score
            </p>

            <h2 className="font-syne text-5xl font-bold text-green mb-4">
              92%
            </h2>

            <p className="text-sm text-muted">
              Excellent safety activity this week.
            </p>

          </div>

          {/* Tracking */}
          <div className="bg-bg2 border border-white/10 rounded-3xl p-8">

            <p className="text-muted text-sm mb-3">
              Active Tracking
            </p>

            <h2 className="font-syne text-4xl font-bold mb-4">
              ON
            </h2>

            <div className="flex items-center gap-2 text-green text-sm">

              <span className="w-2 h-2 rounded-full bg-green animate-pulse" />

              Live location sharing enabled

            </div>

          </div>

          {/* Contacts */}
          <div className="bg-bg2 border border-white/10 rounded-3xl p-8">

            <p className="text-muted text-sm mb-3">
              Trusted Contacts
            </p>

            <h2 className="font-syne text-5xl font-bold mb-4">
              {contacts.length}
            </h2>

            <p className="text-sm text-muted">
              Contacts ready for emergency alerts.
            </p>

          </div>

        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left */}
          <div className="lg:col-span-2 flex flex-col gap-8">

            {/* SOS */}
            <div className="bg-bg2 border border-white/10 rounded-3xl p-8">

              <div className="flex items-center justify-between mb-8">

                <div>

                  <p className="text-accent text-sm font-semibold mb-2">
                    Emergency SOS
                  </p>

                  <h2 className="font-syne text-3xl font-bold">
                    Quick Emergency Trigger
                  </h2>

                </div>

                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-3xl">
                  🚨
                </div>

              </div>

              <button onClick={triggerSOS} className="w-full bg-accent hover:scale-[1.02] transition-all duration-300 py-5 rounded-2xl text-xl font-bold shadow-lg shadow-accent/20">

                TRIGGER SOS

              </button>

            </div>

            {/* Alerts */}
            <div className="bg-bg2 border border-white/10 rounded-3xl p-8">

              <div className="mb-8">

                <p className="text-accent text-sm font-semibold mb-2">
                  Recent Activity
                </p>

                <h2 className="font-syne text-3xl font-bold">
                  Recent Alerts
                </h2>

              </div>

              <div className="flex flex-col gap-5">

                {alerts.map((alert, index) => (

                  <div
                    key={index}
                    className="flex items-center justify-between border border-white/5 bg-black/20 rounded-2xl p-5"
                  >

                    <div>

                      <h3 className="font-semibold mb-1">
                        {alert.title}
                      </h3>

                      <p className="text-muted text-sm">
                        {alert.time}
                      </p>

                    </div>

                    <span className="text-green text-sm">
                      {alert.status}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-8">

            {/* Contacts */}
            <div className="bg-bg2 border border-white/10 rounded-3xl p-8">

              <div className="mb-8">

                <p className="text-accent text-sm font-semibold mb-2">
                  Emergency Contacts
                </p>

                <h2 className="font-syne text-3xl font-bold">
                  Trusted Contacts
                </h2>

              </div>

              <div className="flex flex-col gap-4">

                {contacts.map((contact, index) => (

                  <div
                    key={index}
                    className="flex items-center justify-between border border-white/5 rounded-2xl p-4 bg-black/20"
                  >

                    <div>

                      <h3 className="font-medium">
                        {contact.name}
                      </h3>

                      <p className="text-muted text-sm">
                        {contact.phone}
                      </p>

                    </div>

                    <button className="text-accent text-sm hover:underline">
                      Call
                    </button>

                  </div>

                ))}

              </div>

            </div>

            {/* Tip */}
            <div className="bg-gradient-to-br from-accent/20 to-purple/20 border border-white/10 rounded-3xl p-8">

              <p className="text-accent text-sm font-semibold mb-3">
                Safety Tip
              </p>

              <h2 className="font-syne text-2xl font-bold mb-4">
                Share your live route before traveling at night.
              </h2>

              <p className="text-muted leading-relaxed">
                Trusted contacts can monitor your route and receive alerts if anything unusual happens.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}