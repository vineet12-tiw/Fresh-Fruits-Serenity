import { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, MapPin, MessageCircle, ShieldCheck, Home, Package, Minus, Plus } from 'lucide-react';
import BoxContents from './components/BoxContents';
import HeroSlider from './components/HeroSlider';

export default function App() {
  const [society, setSociety] = useState<string>("");
  const [flatNumber, setFlatNumber] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);

  const currentBatch: string = "Batch #4: Banganapalle";
  const deliveryDay: string = "This Sunday";

  // We separate the numeric value so we can do math on it
  const pricePerBox: number = 500;
  const totalAmount: number = pricePerBox * quantity;

  const handleOrder = (): void => {
    if (!society) {
      alert("Please select your society first!");
      return;
    }
    if (!flatNumber.trim()) {
      alert("Please enter your flat/villa number!");
      return;
    } 

    const phone = "917330691492"; // Replace with your WhatsApp Business number

    // Updated message format with quantity and total amount
    const message = encodeURIComponent(
      `Hi! I'd like to pre-order *${quantity} box(es)* of the ${currentBatch}!\n\n` +
      `*Society:* ${society}\n` +
      `*Flat/Villa:* ${flatNumber}\n` +
      `*Quantity:* ${quantity}\n` +
      `*Total Amount:* ₹${totalAmount}`
    );

    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50 text-slate-800">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden"
      >
        {/* Visual Hero Section */}
        <HeroSlider />

        <div className="p-8 text-center">
          <h1 className="text-3xl font-extrabold mb-2 tracking-tight text-orange-600">Fresh Fruits Serenity</h1>

          {/* Trust Badge Section */}
          <div className="flex flex-col items-center gap-2 mb-6 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
              <ShieldCheck size={18} />
              <span>Safe & Natural Ripening</span>
            </div>
            <p className="text-xs text-slate-500 text-center px-2">
              Matured using patented <strong>en-ripe</strong> technology. 100% natural and compliant with strict European safety standards. Zero carbide.
            </p>
          </div>

          <div className="bg-amber-50 rounded-2xl p-4 mb-6 border border-amber-100">
            <h2 className="text-xl font-bold text-amber-900">{currentBatch}</h2>
            <p className="text-amber-700 font-medium text-lg mt-1">₹{pricePerBox} / Box (5kg)</p>
            <p className="text-amber-600 text-sm mt-2">Delivery: <strong>{deliveryDay}</strong></p>
          </div>

          <div className="text-left">
            <BoxContents />
          </div>

          {/* Form Details */}
          <div className="mb-6 text-left space-y-4">

            {/* Society Selection */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                <MapPin size={16} /> Select Your Society
              </label>
              <select
                className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                value={society}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSociety(e.target.value)}
              >
                <option value="" disabled>Choose your society...</option>
                <option value="Aparna Sarovar">Aparna Sarovar</option>
                <option value="My Home Bhooja">My Home Bhooja</option>
                <option value="PBEL City">PBEL City</option>
              </select>
            </div>

            {/* Flat Number & Quantity (Animated visibility based on society selection) */}
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: society ? 1 : 0, height: society ? 'auto' : 0 }}
              className="overflow-hidden space-y-4"
            >
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Home size={16} /> Flat / Villa Number
                </label>
                <input
                  type="text"
                  placeholder="e.g., Block B, 402"
                  className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                  value={flatNumber}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFlatNumber(e.target.value)}
                />
              </div>

              {/* Quantity Selector */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Package size={16} /> Number of Boxes
                </label>
                <div className="flex items-center justify-between w-full p-2 border border-slate-200 rounded-xl bg-slate-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 bg-white rounded-lg shadow-sm border border-slate-100 hover:bg-slate-100 text-slate-600 transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="font-bold text-lg w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 bg-white rounded-lg shadow-sm border border-slate-100 hover:bg-slate-100 text-slate-600 transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </motion.div>

          </div>

          {/* CTA Button with Dynamic Total */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleOrder}
            className="w-full bg-[#25D366] text-white font-bold py-4 rounded-xl flex justify-between items-center px-6 shadow-lg hover:bg-[#20bd5a] transition-colors"
          >
            <div className="flex items-center gap-2">
              <MessageCircle size={20} />
              <span>Order via WhatsApp</span>
            </div>
            {/* Dynamic Total Display */}
            {society && (
              <span className="bg-white/20 px-3 py-1 rounded-lg text-sm">
                ₹{totalAmount}
              </span>
            )}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}