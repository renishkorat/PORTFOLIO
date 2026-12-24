import { useState } from "react";

function Contact() {
  const [messageLength, setMessageLength] = useState(0);

  function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const subject = form.subject.value;
    const message = form.message.value;

    const mailtoLink = `mailto:koratrenish350@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -left-16 top-16 h-72 w-72 rounded-full bg-cyan-400/12 blur-[120px]" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-indigo-500/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-10 text-center sm:mb-12">
          <p className="font-mono-tech mb-2.5 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">
            04 / Get In Touch
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Contact{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Have a project in mind or want to work together? Feel free to
            contact me. I&apos;d love to hear from you!
          </p>
        </div>

        {/* Contact Bento Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-5 lg:gap-8">
          {/* Contact Info Card */}
          <div className="glass-card rounded-3xl p-5 sm:p-7 lg:col-span-2">
            <h3 className="mb-6 text-xl font-bold text-white sm:text-2xl">
              Contact <span className="text-cyan-400">Info</span>
            </h3>

            <div className="space-y-4">
              {/* Location */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-slate-950/65 p-3.5 sm:p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>

                <div className="min-w-0">
                  <p className="text-xs text-slate-400 sm:text-sm">Location</p>
                  <p className="text-sm font-semibold text-slate-100 sm:text-base">
                    Ahmedabad, Gujarat, India
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-slate-950/65 p-3.5 sm:p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </span>

                <div className="min-w-0">
                  <p className="text-xs text-slate-400 sm:text-sm">
                    WhatsApp
                  </p>
                  <a
                    href="https://wa.me/917984048969"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-100 transition hover:text-cyan-300 sm:text-base"
                  >
                    +91 79840 48969
                    <span className="text-xs text-cyan-400" aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-slate-950/65 p-3.5 sm:p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>

                <div className="min-w-0">
                  <p className="text-xs text-slate-400 sm:text-sm">
                    Email Address
                  </p>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=koratrenish350@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-sm font-semibold text-slate-100 transition hover:text-cyan-300 sm:text-base"
                  >
                    koratrenish350@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-4">
              <p className="text-xs font-medium leading-6 text-slate-300 sm:text-sm">
                Prefer checking out my repositories directly? Explore my code
                and latest commits on{" "}
                <a
                  href="https://github.com/renishkorat"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
                >
                  GitHub ↗
                </a>
              </p>
            </div>
          </div>

          {/* Contact Form Card */}
          <form
            onSubmit={handleSubmit}
            className="glass-card rounded-3xl p-5 sm:p-7 lg:col-span-3 lg:p-8"
          >
            <h3 className="mb-6 text-xl font-bold text-white sm:text-2xl">
              Send Me a <span className="text-cyan-400">Message</span>
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="min-h-[48px] w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="min-h-[48px] w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Enter message subject"
                required
                className="min-h-[48px] w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            {/* Message */}
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-200"
                >
                  Your Message
                </label>
                <span className="font-mono-tech text-xs text-slate-400">
                  {messageLength}/200
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                placeholder="Write your message here..."
                maxLength={200}
                required
                onChange={(e) => setMessageLength(e.target.value.length)}
                className="w-full resize-y rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-6 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3 text-base font-bold text-slate-950 shadow-[0_10px_28px_-8px_rgba(34,211,238,0.5)] transition hover:brightness-110"
            >
              Send Message
              <span aria-hidden="true">➤</span>
            </button>

            <p className="mt-4 text-xs leading-5 text-slate-400">
              Your default email application will open with the message
              prepared. You can review and send it there.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
