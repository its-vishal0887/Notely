import { motion } from "motion/react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [paying, setPaying] = useState(false);
  const [payingAmount, setPayingAmount] = useState(null);
  const navigate = useNavigate();

  const handlePaying = async (amount) => {
    setPayingAmount(amount);
    setPaying(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10 relative">
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-gray-600 hover:text-black mb-6"
      >
        ⬅️ Back
      </button>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-3xl font-bold">Buy Credits</h1>
        <p className="text-gray-600 mt-2">
          Choose a plan that fits your study notes
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        <PricingCard
          title="Starter"
          price="₹100"
          amount={100}
          credits="50 Credits"
          description="Perfect for quick revisions"
          features={[
            "Generate AI notes",
            "Exam-focused answers",
            "Diagram & charts support",
            "Fast generation",
          ]}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
          onBuy={handlePaying}
          paying={paying}
          payingAmount={payingAmount}
        />

        <PricingCard
          title="Student"
          price="₹250"
          amount={250}
          credits="150 Credits"
          description="Ideal for regular study sessions"
          popular
          features={[
            "Generate AI notes",
            "Exam-focused answers",
            "Diagram & charts support",
            "Priority generation",
          ]}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
          onBuy={handlePaying}
          paying={paying}
          payingAmount={payingAmount}
        />

        <PricingCard
          title="Pro"
          price="₹500"
          amount={500}
          credits="350 Credits"
          description="Best for intensive exam preparation"
          features={[
            "Unlimited AI notes",
            "Advanced exam answers",
            "Diagram & charts support",
            "Fastest generation",
          ]}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
          onBuy={handlePaying}
          paying={paying}
          payingAmount={payingAmount}
        />
      </div>
    </div>
  );
};

function PricingCard({
  title,
  price,
  amount,
  credits,
  description,
  features,
  popular,
  selectedPrice,
  setSelectedPrice,
  onBuy,
  paying,
  payingAmount,
}) {
  const isSelected = selectedPrice === amount;
  const isPayingThisCard = paying && payingAmount === amount;

  return (
    <motion.div
      onClick={() => setSelectedPrice(amount)}
      whileHover={{ y: -4 }}
      className={`relative cursor-pointer rounded-xl p-6 bg-white border transition ${
        isSelected
          ? "border-black"
          : popular
            ? "border-indigo-500"
            : "border-gray-200"
      }`}
    >
      {popular && !isSelected && (
        <span className="absolute top-4 right-4 text-xs px-2 py-1 rounded bg-indigo-600 text-white">
          Popular
        </span>
      )}
      {isSelected && (
        <span className="absolute top-4 right-4 text-xs px-2 py-1 rounded bg-black text-white">
          Selected
        </span>
      )}

      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
      <div className="mt-4">
        <p className="text-3xl font-bold">{price}</p>
        <p className="text-sm text-indigo-600">{credits}</p>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onBuy(amount);
        }}
        disabled={isPayingThisCard}
        className={`w-full mt-5 py-2 rounded-lg font-medium transition ${
          isPayingThisCard
            ? "bg-gray-300 cursor-not-allowed"
            : isSelected
              ? "bg-black text-white"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
        }`}
      >
        {isPayingThisCard
          ? "Processing..."
          : isSelected
            ? "Buy Now"
            : "Select Plan"}
      </button>

      <ul className="mt-5 space-y-2 text-sm text-gray-600">
        {features.map((feature, index) => (
          <li key={index} className="flex gap-2">
            <span className="text-green-600">✓</span>
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default Pricing;
