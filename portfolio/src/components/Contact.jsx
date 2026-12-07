import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { useFadeUp } from '../hooks/useFadeUp';

export default function Contact() {
  const formRef = useRef(null);
  const { ref: leftRef, className: leftFadeClass } = useFadeUp();
  const { ref: rightRef, className: rightFadeClass } = useFadeUp();

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus({ type: '', message: '' });

    try {
      await emailjs.sendForm(
        'YOUR_SERVICE_ID_HERE',
        'YOUR_TEMPLATE_ID_HERE',
        formRef.current,
        { publicKey: 'YOUR_PUBLIC_KEY_HERE' }
      );

      setStatus({ type: 'success', message: 'Message sent successfully!' });
      formRef.current.reset();
    } catch {
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please try again.',
      });
    } finally {
      setIsSending(false);
      setTimeout(() => setStatus({ type: '', message: '' }), 4000);
    }
  };

  return (
    <section id="contact" className="py-32 px-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
        <div ref={leftRef} className={leftFadeClass}>
          <div className="text-accent-dark text-[10px] uppercase tracking-[0.3em] mb-4">
            CONTACT
          </div>
          <h2 className="font-bebas text-7xl leading-none mb-6">
            LET'S WORK <br /> TOGETHER
          </h2>
          <p className="text-gray-400">
            Have a project in mind? Let's build something great.
          </p>
        </div>

        <div ref={rightRef} className={rightFadeClass}>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                className="bg-[#141414] border border-white/10 rounded-lg p-4 focus:border-accent-dark outline-none transition"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="bg-[#141414] border border-white/10 rounded-lg p-4 focus:border-accent-dark outline-none transition"
              />
            </div>
            <textarea
              name="message"
              placeholder="Message"
              rows="5"
              required
              className="bg-[#141414] border border-white/10 rounded-lg p-4 focus:border-accent-dark outline-none transition"
            />
            <button
              type="submit"
              disabled={isSending}
              className="bg-accent text-black font-bold py-4 rounded-full hover:bg-accent-dark transition transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSending ? 'Sending...' : 'Send Message →'}
            </button>

            {status.message && (
              <div
                className={`text-center text-sm ${
                  status.type === 'success' ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {status.message}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}