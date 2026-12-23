import { motion } from "motion/react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { serverUrl } from "../App";
import { updateCredits } from "../redux/userSlice";

const Pricing = () => {
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [payingPlanId, setPayingPlanId] = useState(null);
  const [paymentMessage, setPaymentMessage] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.userData);

  const handlePaying = async (planId) => {
    setPaymentMessage("");
    setPaymentError("");
    setPayingPlanId(planId);

    try {
      const key = import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (!key || !window.Razorpay) {
        throw new Error("Razorpay checkout is not configured");
      }

      const { data: order } = await axios.post(
        `${serverUrl}/api/create-order`,
        { planId },
        { withCredentials: true }
      );

      let checkoutFinished = false;
      const checkout = new window.Razorpay({
        key,
        amount: order.amount,
        currency: order.currency,
        name: "Notely.AI",
        description: "Purchase credits",
        order_id: order.order_id,
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        handler: async (response) => {
          checkoutFinished = true;
          try {
            const { data } = await axios.post(
              `${serverUrl}/api/verify-payment`,
              response,
              { withCredentials: true }
            );
            dispatch(updateCredits(data.credits));
            setPaymentMessage("Payment successful. Your credits have been added.");
          } catch (error) {
            setPaymentError(
              error.response?.data?.message || "Payment verification failed."
            );
          } finally {
            setPayingPlanId(null);
          }
        },
        modal: {
          ondismiss: () => {
            if (!checkoutFinished) {
              setPaymentMessage("Checkout was closed before payment completed.");
            }
            setPayingPlanId(null);
          },
        },
        theme: { color: "#4f46e5" },
      });

      checkout.on("payment.failed", (event) => {
        checkoutFinished = true;
        setPaymentError(
          event.error?.description || "Payment failed. Please try again."
        );
      });
      checkout.open();
    } catch (error) {
      setPaymentError(
        error.response?.data?.message || error.message || "Unable to start checkout."
      );
      setPayingPlanId(null);
    }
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

      {paymentError && (
        <p className="mb-4 text-center text-sm text-red-600" role="alert">
          {paymentError}
        </p>
      )}
      {paymentMessage && (
        <p className="mb-4 text-center text-sm text-green-700" role="status">
          {paymentMessage}
        </p>
      )}

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        <PricingCard
          title="Starter"
          price="₹100"
          planId="starter"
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
          payingPlanId={payingPlanId}
        />

        <PricingCard
          title="Student"
          price="₹250"
          planId="student"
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
          payingPlanId={payingPlanId}
        />

        <PricingCard
          title="Pro"
          price="₹500"
          planId="pro"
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
          payingPlanId={payingPlanId}
        />
      </div>
    </div>
  );
};

function PricingCard({
  title,
  price,
  planId,
  credits,
  description,
  features,
  popular,
  selectedPrice,
  setSelectedPrice,
  onBuy,
  payingPlanId,
}) {
  const amount = { starter: 100, student: 250, pro: 500 }[planId];
  const isSelected = selectedPrice === amount;
  const isPayingThisCard = payingPlanId === planId;
  const isPaymentInProgress = payingPlanId !== null;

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
          onBuy(planId);
        }}
        disabled={isPaymentInProgress}
        className={`w-full mt-5 py-2 rounded-lg font-medium transition ${
          isPayingThisCard
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-indigo-600 text-white hover:bg-indigo-700"
        }`}
      >
        {isPayingThisCard ? "Processing..." : "Buy Now"}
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
