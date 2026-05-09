import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Contacts() {
    const user = JSON.parse(
  localStorage.getItem("saferoute-user")
);

if (!user) {
  window.location.href = "/login";
}

  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "Mom",
      phone: "+91 9876543210",
    },
    {
      id: 2,
      name: "Papa",
      phone: "+91 9123456780",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  // Handle Input
  function handleChange(e) {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  }

  // Add Contact
  function addContact(e) {

    e.preventDefault();

    if (!formData.name || !formData.phone) return;

    const newContact = {
      id: Date.now(),
      name: formData.name,
      phone: formData.phone,
    };

    setContacts([...contacts, newContact]);

    setFormData({
      name: "",
      phone: "",
    });

  }

  // Delete Contact
  function deleteContact(id) {

    setContacts(
      contacts.filter(contact => contact.id !== id)
    );

  }

  return (
    <main className="min-h-screen bg-bg text-white">

      <Navbar />

      <section className="max-w-6xl mx-auto px-6 md:px-12 py-12">

        {/* Header */}
        <div className="mb-12">

          <p className="text-accent uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            EMERGENCY CONTACTS
          </p>

          <h1 className="font-syne text-5xl font-extrabold mb-4">
            Trusted Contacts
          </h1>

          <p className="text-muted text-lg">
            Manage people who will receive emergency alerts.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Add Contact Form */}
          <div className="bg-bg2 border border-white/10 rounded-3xl p-8">

            <h2 className="font-syne text-3xl font-bold mb-8">
              Add Contact
            </h2>

            <form
              onSubmit={addContact}
              className="flex flex-col gap-6"
            >

              {/* Name */}
              <div>

                <label className="block text-sm text-muted mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter contact name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-card border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
                />

              </div>

              {/* Phone */}
              <div>

                <label className="block text-sm text-muted mb-2">
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-card border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
                />

              </div>

              {/* Submit */}
              <button
                type="submit"
                className="bg-accent hover:opacity-90 transition py-3 rounded-xl font-semibold"
              >
                Add Trusted Contact
              </button>

            </form>

          </div>

          {/* Contacts List */}
          <div className="bg-bg2 border border-white/10 rounded-3xl p-8">

            <div className="flex items-center justify-between mb-8">

              <h2 className="font-syne text-3xl font-bold">
                Contact List
              </h2>

              <div className="bg-accent/10 text-accent px-4 py-2 rounded-xl text-sm font-medium">
                {contacts.length} Contacts
              </div>

            </div>

            <div className="flex flex-col gap-5">

              {contacts.length === 0 ? (

                <div className="text-center py-20 text-muted">

                  No trusted contacts added yet.

                </div>

              ) : (

                contacts.map(contact => (

                  <div
                    key={contact.id}
                    className="bg-black/20 border border-white/5 rounded-2xl p-5 flex items-center justify-between"
                  >

                    <div>

                      <h3 className="font-semibold text-lg mb-1">
                        {contact.name}
                      </h3>

                      <p className="text-muted">
                        {contact.phone}
                      </p>

                    </div>

                    <button
                      onClick={() => deleteContact(contact.id)}
                      className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/30 transition"
                    >
                      Delete
                    </button>

                  </div>

                ))

              )}

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}