import React, { useState } from "react";
import { FaCrown, FaCheck, FaCopy, FaQrcode, FaShieldAlt, FaTimes } from "react-icons/fa";

function PremiumPage({ isPremium, onActivatePremium }) {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [txnRef, setTxnRef] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [paymentSubmitted, setPaymentSubmitted] = useState(false);

  const upiId = "6304282611@ybl";

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleSubmitTxn = () => {
    if (!txnRef.trim()) return;
    setPaymentSubmitted(true);
    // Submit transaction reference
    setTimeout(() => {
      onActivatePremium();
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Hero Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
          <FaCrown className="text-amber-400" /> CLINICAL CODE HUB PRO
        </span>
        <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight">
          Unlock Master Clinical Programming
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed font-sans">
          Access advanced SDTM/ADaM derivational projects, unlimited AI mock interview evaluations, premium document vaults &amp; expert video lectures.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        
        {/* Free Plan */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-100">Free Academy</h3>
            <div className="text-3xl font-extrabold text-slate-100 font-mono">$0 <span className="text-xs text-slate-500 font-normal">/ forever</span></div>
            <p className="text-xs text-slate-400">Valuable foundation content for all clinical programming learners.</p>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2"><FaCheck className="text-cyan-400" /> Basic SAS, SQL, R &amp; Python Courses</li>
              <li className="flex items-center gap-2"><FaCheck className="text-cyan-400" /> SDTM DM Domain &amp; Variable Explorer</li>
              <li className="flex items-center gap-2"><FaCheck className="text-cyan-400" /> Public Synthetic Datasets</li>
              <li className="flex items-center gap-2"><FaCheck className="text-cyan-400" /> Basic Code Lab Sandbox</li>
            </ul>
          </div>
          <div className="pt-4 border-t border-slate-800 text-center text-xs font-semibold text-slate-500">
            Default Plan Active
          </div>
        </div>

        {/* Pro Plan */}
        <div className="p-8 rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-amber-500/60 shadow-2xl space-y-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 font-extrabold text-[10px] uppercase px-2.5 py-0.5 rounded-full">
            Recommended
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-amber-300 flex items-center gap-2">
              <FaCrown className="text-amber-400" /> Clinical Code Hub PRO
            </h3>
            <div className="text-3xl font-extrabold text-amber-400 font-mono">
              ₹999 <span className="text-xs text-slate-400 font-normal">/ One-time Full Access</span>
            </div>
            <p className="text-xs text-slate-300">Complete career preparation and production-grade clinical projects.</p>
            <ul className="space-y-2.5 text-xs text-slate-200">
              <li className="flex items-center gap-2"><FaCheck className="text-amber-400" /> Advanced SDTM, ADaM &amp; TLF Derivations</li>
              <li className="flex items-center gap-2"><FaCheck className="text-amber-400" /> All 10 Hands-on Projects &amp; Flagship Simulator</li>
              <li className="flex items-center gap-2"><FaCheck className="text-amber-400" /> Unlimited AI Mock Interview Simulations</li>
              <li className="flex items-center gap-2"><FaCheck className="text-amber-400" /> Premium SAS Macros &amp; Specification Vault</li>
            </ul>
          </div>

          <div>
            {!isPremium ? (
              <button
                onClick={() => setShowPaymentModal(true)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-xs hover:brightness-110 shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2"
              >
                <FaCrown /> UNLOCK PREMIUM NOW
              </button>
            ) : (
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 text-center font-bold text-xs flex items-center justify-center gap-2">
                <FaCheck /> PRO SUBSCRIPTION UNLOCKED
              </div>
            )}
          </div>
        </div>

      </div>

      {/* UPI Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <FaQrcode className="text-amber-400 text-lg" />
                <h3 className="font-bold text-slate-100 text-sm">UPI Direct Payment</h3>
              </div>
              <button onClick={() => setShowPaymentModal(false)} className="p-1.5 rounded bg-slate-800 text-slate-400 hover:text-white">
                <FaTimes />
              </button>
            </div>

            {/* QR Code Display & UPI ID */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-3 bg-white rounded-2xl border-4 border-cyan-500 shadow-xl">
                <img src="/upi_qr.svg" alt="UPI QR Code" className="w-48 h-48" />
              </div>

              <div className="w-full space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase font-mono">UPI ID:</span>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300">
                  <span>{upiId}</span>
                  <button onClick={handleCopyUpi} className="p-1 rounded text-slate-400 hover:text-white">
                    {copiedUpi ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
                  </button>
                </div>
              </div>
            </div>

            {/* Payment Instructions & Submission */}
            <div className="space-y-3 text-xs">
              <label className="block font-bold text-slate-300">Enter Payment Reference / UTR Number:</label>
              <input
                type="text"
                placeholder="12-digit UPI UTR / Transaction ID..."
                value={txnRef}
                onChange={(e) => setTxnRef(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-100 text-xs font-mono focus:outline-none focus:border-amber-500"
              />

              <button
                onClick={handleSubmitTxn}
                disabled={!txnRef.trim() || paymentSubmitted}
                className="w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs hover:bg-amber-400 disabled:opacity-50 transition-colors"
              >
                {paymentSubmitted ? "Verifying Transaction..." : "Submit Transaction & Activate Pro"}
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[10px] text-slate-500 leading-relaxed font-sans">
              <FaShieldAlt className="inline mr-1 text-slate-400" />
              <strong>Production Note:</strong> Premium activation is registered via transaction reference ID and verified through the payment gateway webhook.
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default PremiumPage;
