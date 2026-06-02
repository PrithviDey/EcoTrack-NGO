import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { IndianRupee, ShieldCheck, Heart, Award, ArrowLeft, RefreshCw, CreditCard } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Donate: React.FC = () => {
  const { user, submitDonation, setCurrentPage } = useApp();

  const [campaign, setCampaign] = useState('Western Ghats Reforestation');
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(250);
  const [customAmount, setCustomAmount] = useState('');
  const [step, setStep] = useState<'amount' | 'payment' | 'success'>('amount');
  
  const [cardName, setCardName] = useState(user?.name || '');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [processing, setProcessing] = useState(false);

  // Retrieve pre-selected campaign from Campaigns page redirect
  useEffect(() => {
    const selected = sessionStorage.getItem('selectedCampaign');
    if (selected) {
      setCampaign(selected);
      sessionStorage.removeItem('selectedCampaign');
    }
  }, []);

  const presets = [100, 250, 500, 1000, 2000];

  const getAmount = (): number => {
    if (selectedAmount === 'custom') {
      return parseFloat(customAmount) || 0;
    }
    return selectedAmount;
  };

  const getImpact = (amt: number) => {
    const trees = Math.floor(amt / 100);
    const co2 = trees * 44; // 44 lbs (approx 20 kg) of CO2 offset per tree
    return { trees, co2 };
  };

  const handleNextStep = () => {
    const amt = getAmount();
    if (amt <= 0) {
      setErrors({ amount: "Please select or input a valid amount greater than ₹0" });
      return;
    }
    setErrors({});
    setStep('payment');
  };

  const validateCardForm = () => {
    const err: Record<string, string> = {};
    if (!cardName.trim()) err.cardName = "Cardholder name is required";
    if (!cardNumber.trim() || cardNumber.length < 16) err.cardNumber = "Enter a valid 16-digit card number";
    if (!cardExpiry.trim() || !cardExpiry.includes('/')) err.cardExpiry = "Expiry date (MM/YY) is required";
    if (!cardCvv.trim() || cardCvv.length < 3) err.cardCvv = "CVV is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCardForm()) return;

    setProcessing(true);
    
    // Simulate transaction delay
    setTimeout(() => {
      setProcessing(false);
      const amt = getAmount();
      submitDonation(amt, campaign);
      
      // Fire confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.55 }
      });

      setStep('success');
    }, 2000);
  };

  const resetFlow = () => {
    setSelectedAmount(250);
    setCustomAmount('');
    setStep('amount');
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setErrors({});
  };

  const donationAmount = getAmount();
  const impact = getImpact(donationAmount);

  return (
    <div className="relative pt-24 min-h-screen max-w-4xl mx-auto px-4 z-10">
      <div className="py-12">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: Select Amount */}
          {step === 'amount' && (
            <motion.div
              key="amount"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10"
            >
              <div className="text-center space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] text-forest-600 dark:text-forest-400 font-bold">
                  Fuel the Change
                </span>
                <h1 className="text-4xl sm:text-5xl font-heading font-black text-gray-900 dark:text-white">
                  Support Our Initiatives
                </h1>
                <div className="w-16 h-1 bg-forest-500 mx-auto rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                {/* Form parameters */}
                <div className="md:col-span-7 p-6 sm:p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-6">
                  {/* Select Campaign */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Donate to Campaign</label>
                    <select
                      value={campaign}
                      onChange={(e) => setCampaign(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-250 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white font-medium"
                    >
                      <option value="Western Ghats Reforestation">Western Ghats Reforestation</option>
                      <option value="Indian Ocean Coastal Cleanup">Indian Ocean Coastal Cleanup</option>
                      <option value="Save the Royal Bengal Tiger">Save the Royal Bengal Tiger</option>
                      <option value="Urban Green Canopy Drive">Urban Green Canopy Drive</option>
                    </select>
                  </div>

                  {/* Preset Grid */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Select Donation Amount</label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                      {presets.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setSelectedAmount(preset);
                            setErrors({});
                          }}
                          className={`py-3.5 border rounded-xl text-center font-heading font-black text-base transition-all duration-300 ${
                            selectedAmount === preset
                              ? 'bg-forest-600 text-white border-transparent shadow-md scale-102'
                              : 'bg-white dark:bg-black/50 border-gray-200 dark:border-forest-950/20 text-gray-600 dark:text-gray-400 hover:bg-gray-50'
                          }`}
                        >
                          ₹{preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom input */}
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAmount('custom');
                        setErrors({});
                      }}
                      className={`w-full py-3.5 border rounded-xl text-center font-heading font-bold text-sm transition-all ${
                        selectedAmount === 'custom'
                          ? 'bg-forest-600/10 border-forest-500 text-forest-600 dark:text-forest-400 font-extrabold'
                          : 'bg-white dark:bg-black/50 border-gray-200 dark:border-forest-950/20 text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      Or Enter Custom Amount
                    </button>

                    {selectedAmount === 'custom' && (
                      <div className="relative mt-2">
                        <IndianRupee className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                        <input
                          type="number"
                          placeholder="Amount in INR"
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setErrors({});
                          }}
                          className="w-full pl-9 pr-4 py-3 bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white"
                        />
                      </div>
                    )}
                    {errors.amount && <span className="text-xs text-rose-500 font-semibold">{errors.amount}</span>}
                  </div>

                  <button
                    onClick={handleNextStep}
                    className="w-full py-4 bg-forest-600 hover:bg-forest-700 text-white font-bold rounded-2xl shadow-lg shadow-forest-600/25 hover:scale-101 transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Proceed to Payment</span>
                  </button>
                </div>

                {/* Impact visualization widget */}
                <div className="md:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-forest-500/5 dark:bg-black/45 border border-forest-500/15 text-left h-full">
                  <div className="space-y-6">
                    <div className="p-3 bg-forest-500/10 text-forest-600 dark:text-forest-400 rounded-2xl inline-block">
                      <Heart className="w-6 h-6 fill-current" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white">
                      Your Donation Impact
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      Every contribution directly funds planting operations, logistics, materials, and local support teams. Here is the estimated footprint of your support:
                    </p>

                    <div className="space-y-4 pt-2">
                      <div className="flex items-center space-x-3 p-3.5 rounded-xl bg-white dark:bg-black/50 border border-gray-150 dark:border-forest-950/10">
                        <div className="text-2xl font-black text-forest-600 dark:text-forest-400 font-heading shrink-0">
                          {impact.trees}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
                          Native trees planted and monitored to full maturity.
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 p-3.5 rounded-xl bg-white dark:bg-black/50 border border-gray-150 dark:border-forest-950/10">
                        <div className="text-2xl font-black text-indigo-500 font-heading shrink-0">
                          {impact.co2}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
                          Pounds of carbon dioxide absorbed from the atmosphere over time.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800 flex items-center gap-1.5 mt-6">
                    <ShieldCheck className="w-4 h-4 text-forest-500" />
                    <span>Secure, encrypted 256-bit transactional gateway.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Checkout form */}
          {step === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-4">
                <button
                  onClick={() => setStep('amount')}
                  className="inline-flex items-center space-x-2 text-xs font-bold text-gray-500 hover:text-forest-600 dark:text-gray-400 dark:hover:text-forest-400"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Amount Selection</span>
                </button>
                <h1 className="text-3xl sm:text-4xl font-heading font-black text-gray-900 dark:text-white">
                  Payment Details
                </h1>
                <div className="text-lg font-bold text-forest-600 dark:text-forest-400">
                  Total Contribution: ₹{donationAmount.toLocaleString()}
                </div>
              </div>

              <form onSubmit={handleDonateSubmit} className="max-w-md mx-auto p-8 rounded-3xl glass-panel border border-white/20 dark:border-forest-950/20 text-left space-y-6">
                {/* Cardholder Name */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white"
                  />
                  {errors.cardName && <span className="text-xs text-rose-500 font-semibold">{errors.cardName}</span>}
                </div>

                {/* Card Number */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
                    <input
                      type="text"
                      maxLength={16}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                      placeholder="4111 2222 3333 4444"
                      className="w-full pl-10 pr-4 py-3 bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white"
                    />
                  </div>
                  {errors.cardNumber && <span className="text-xs text-rose-500 font-semibold">{errors.cardNumber}</span>}
                </div>

                {/* Expiry & CVV */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Expiry */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Expiry (MM/YY)</label>
                    <input
                      type="text"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => {
                        let val = e.target.value;
                        if (val.length === 2 && !val.includes('/')) {
                          val += '/';
                        }
                        setCardExpiry(val);
                      }}
                      placeholder="12/28"
                      className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white"
                    />
                    {errors.cardExpiry && <span className="text-xs text-rose-500 font-semibold">{errors.cardExpiry}</span>}
                  </div>

                  {/* CVV */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300">CVV</label>
                    <input
                      type="password"
                      maxLength={3}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                      placeholder="***"
                      className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-200 dark:border-forest-950/20 rounded-xl focus:outline-none focus:border-forest-500 dark:text-white"
                    />
                    {errors.cardCvv && <span className="text-xs text-rose-500 font-semibold">{errors.cardCvv}</span>}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={processing}
                  className="w-full py-4 bg-forest-600 hover:bg-forest-700 disabled:bg-forest-500/50 text-white font-bold rounded-2xl shadow-lg shadow-forest-600/25 transition-all text-center flex items-center justify-center space-x-2"
                >
                  {processing ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5" />
                      <span>Process Donation</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          )}

          {/* STEP 3: Success Screen */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-xl mx-auto space-y-8"
            >
              {/* Certificate Box */}
              <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-emerald-500/30 text-center relative overflow-hidden bg-radial from-forest-950/30 via-transparent to-transparent">
                
                {/* Certificate Background Elements */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-forest-500 via-emerald-400 to-earth-400" />
                <div className="absolute inset-4 border border-forest-500/10 pointer-events-none rounded-2xl" />

                <div className="space-y-6 relative z-10 py-6">
                  <div className="w-16 h-16 bg-forest-500/10 text-forest-500 rounded-full flex items-center justify-center mx-auto border border-forest-500/20">
                    <Award className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-1">
                    <span className="text-xs uppercase tracking-[0.3em] text-forest-600 dark:text-forest-400 font-bold">
                      EcoTrack NGO Recognition
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-heading font-black text-gray-900 dark:text-white">
                      Carbon Offset Certificate
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
                    This certifies that a contribution of **₹{donationAmount}** was made towards the **{campaign}** initiative.
                  </p>

                  <div className="py-4 border-y border-gray-200/50 dark:border-forest-950/20 max-w-xs mx-auto space-y-1">
                    <div className="text-xs uppercase tracking-wider text-gray-400 font-medium">Beneficiary Name</div>
                    <div className="text-base sm:text-lg font-heading font-bold text-gray-900 dark:text-white truncate">
                      {cardName || 'Earth Protector'}
                    </div>
                  </div>

                  {/* Impact footer */}
                  <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-2">
                    <div className="p-3 bg-white/50 dark:bg-black/50 rounded-xl border border-gray-150 dark:border-forest-950/15">
                      <div className="text-xl font-heading font-black text-forest-600 dark:text-forest-400">{impact.trees}</div>
                      <div className="text-xxs uppercase tracking-wider text-gray-400 font-semibold">Trees Funded</div>
                    </div>
                    <div className="p-3 bg-white/50 dark:bg-black/50 rounded-xl border border-gray-150 dark:border-forest-950/15">
                      <div className="text-xl font-heading font-black text-indigo-500">{impact.co2} lbs</div>
                      <div className="text-xxs uppercase tracking-wider text-gray-400 font-semibold">CO2 Offset</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions below certificate */}
              <div className="max-w-md mx-auto flex flex-col gap-3">
                <button
                  onClick={() => setCurrentPage(user ? 'dashboard' : 'home')}
                  className="w-full py-4 bg-forest-600 hover:bg-forest-700 text-white rounded-xl font-bold shadow-md shadow-forest-600/10 transition-all text-sm"
                >
                  {user ? 'View In My Dashboard' : 'Back to Home'}
                </button>
                <button
                  onClick={resetFlow}
                  className="w-full py-4 border border-gray-200 dark:border-forest-950/20 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-black/50 rounded-xl font-bold transition-all text-sm"
                >
                  Make Another Contribution
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
