'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';
import { CheckCircle2, CreditCard, Loader2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const addressSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone number required'),
  address: z.string().min(10, 'Full address required'),
  pincode: z.string().min(6, 'Valid pincode required'),
  city: z.string().min(2, 'City required'),
  state: z.string().min(2, 'State required'),
});

type AddressFormData = z.infer<typeof addressSchema>;

export default function CheckoutPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [loading, setLoading] = useState(false);
  const { cart, mode, clearCart } = useAppStore();
  const router = useRouter();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
  });

  if (cart.length === 0 && step !== 3) {
    router.push('/cart');
    return null;
  }

  const handleNextStep = (data: AddressFormData) => {
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const addressData = getValues();
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart,
          total,
          address: addressData,
          payment: paymentMethod,
          mode,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        clearCart();
        setStep(3);
        if (data.newBadges?.length > 0) {
          data.newBadges.forEach((b: string) =>
            toast.success(`🏅 Badge Unlocked: ${b}!`, {
              style: { borderRadius: '12px', background: '#1f2937', color: '#fff' },
            })
          );
        }
      } else {
        throw new Error('Failed to place order');
      }
    } catch (err) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl py-8">
      {/* Steps indicator */}
      {step !== 3 && (
        <div className="mb-8 flex items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${step === 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500 dark:bg-gray-800'}`}>1</div>
            <span className={`text-sm font-medium ${step === 1 ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500'}`}>Address</span>
          </div>
          <div className="h-px w-12 bg-gray-300 dark:bg-gray-700" />
          <div className="flex items-center gap-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${step === 2 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500 dark:bg-gray-800'}`}>2</div>
            <span className={`text-sm font-medium ${step === 2 ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500'}`}>Payment</span>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-gray-100">Delivery Address</h2>
          <form onSubmit={handleSubmit(handleNextStep)} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                <input
                  {...register('name')}
                  className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
                />
                {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
                <input
                  {...register('phone')}
                  className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
                />
                {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Address</label>
              <textarea
                {...register('address')}
                rows={3}
                className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
              />
              {errors.address && <p className="text-xs text-red-500">{errors.address.message}</p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Pincode</label>
                <input
                  {...register('pincode')}
                  className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
                />
                {errors.pincode && <p className="text-xs text-red-500">{errors.pincode.message}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">City</label>
                <input
                  {...register('city')}
                  className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
                />
                {errors.city && <p className="text-xs text-red-500">{errors.city.message}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">State</label>
                <input
                  {...register('state')}
                  className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
                />
                {errors.state && <p className="text-xs text-red-500">{errors.state.message}</p>}
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-indigo-600 py-3.5 font-semibold text-white hover:bg-indigo-700"
            >
              Continue to Payment
            </button>
          </form>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-gray-100">Payment Method</h2>
            <div className="space-y-3">
              {['UPI', 'Credit/Debit Card', 'Cash on Delivery'].map((method) => (
                <label
                  key={method}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-colors ${
                    paymentMethod === method
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30'
                      : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className={paymentMethod === method ? 'text-indigo-600' : 'text-gray-400'} />
                    <span className="font-medium text-gray-900 dark:text-gray-100">{method}</span>
                  </div>
                  <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === method ? 'border-indigo-600' : 'border-gray-300'
                  }`}>
                    {paymentMethod === method && <div className="h-2.5 w-2.5 rounded-full bg-indigo-600" />}
                  </div>
                  <input
                    type="radio"
                    className="hidden"
                    name="payment"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Total to Pay</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
            <div className="mt-6 flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="w-1/3 rounded-xl border border-gray-200 py-3.5 font-semibold text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                Back
              </button>
              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="flex w-2/3 items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading && <Loader2 size={18} className="animate-spin" />}
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-6 rounded-full bg-emerald-100 p-6 dark:bg-emerald-900/30">
            <CheckCircle2 size={64} className="text-emerald-500" />
          </div>
          <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">Order Confirmed!</h1>
          <p className="mb-8 text-gray-600 dark:text-gray-400">
            Thank you for shopping mindfully with MindCart.
          </p>
          <button
            onClick={() => router.push('/')}
            className="rounded-xl bg-indigo-600 px-8 py-3.5 font-semibold text-white hover:bg-indigo-700"
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
}
