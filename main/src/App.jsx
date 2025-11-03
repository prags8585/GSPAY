import React, { useState } from 'react';
import { CreditCard, Wallet, User, History, Gift, ChevronLeft, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './App.css';

const DEMO_USERS = [
  { id: 1, firstName: 'Rajesh', lastName: 'Kumar', email: 'rajesh.k@email.com', phone: '+91-9876543210', address: '123 MG Road, Mumbai, MH 400001' },
  { id: 2, firstName: 'Priya', lastName: 'Sharma', email: 'priya.s@email.com', phone: '+91-9876543211', address: '45 Park Street, Delhi, DL 110001' },
  { id: 3, firstName: 'Amit', lastName: 'Patel', email: 'amit.p@email.com', phone: '+91-9876543212', address: '789 Brigade Road, Bangalore, KA 560001' },
  { id: 4, firstName: 'Sneha', lastName: 'Singh', email: 'sneha.s@email.com', phone: '+91-9876543213', address: '12 Anna Salai, Chennai, TN 600002' },
  { id: 5, firstName: 'Vikram', lastName: 'Reddy', email: 'vikram.r@email.com', phone: '+91-9876543214', address: '34 Banjara Hills, Hyderabad, TS 500034' },
  { id: 6, firstName: 'Anjali', lastName: 'Mehta', email: 'anjali.m@email.com', phone: '+91-9876543215', address: '56 SG Highway, Ahmedabad, GJ 380015' },
  { id: 7, firstName: 'Karan', lastName: 'Gupta', email: 'karan.g@email.com', phone: '+91-9876543216', address: '78 Park Avenue, Pune, MH 411001' },
  { id: 8, firstName: 'Divya', lastName: 'Iyer', email: 'divya.i@email.com', phone: '+91-9876543217', address: '90 MG Road, Kochi, KL 682016' },
  { id: 9, firstName: 'Rohan', lastName: 'Joshi', email: 'rohan.j@email.com', phone: '+91-9876543218', address: '23 Mall Road, Jaipur, RJ 302001' },
  { id: 10, firstName: 'Meera', lastName: 'Nair', email: 'meera.n@email.com', phone: '+91-9876543219', address: '67 Beach Road, Goa, GA 403001' }
];

const SEED_TRANSACTIONS = [
  { id: 1, userId: 1, method: 'card', fuelType: 'petrol', amount: 2500, status: 'succeeded', date: '2025-10-28', stripeId: 'pi_test_123' },
  { id: 2, userId: 2, method: 'cash', fuelType: 'diesel', amount: 3000, status: 'completed', date: '2025-10-29' },
  { id: 3, userId: 3, method: 'card', fuelType: 'petrol', amount: 1800, status: 'succeeded', date: '2025-10-30', stripeId: 'pi_test_124' },
  { id: 4, userId: 1, method: 'cash', fuelType: 'petrol', amount: 2200, status: 'completed', date: '2025-10-31' },
  { id: 5, userId: 4, method: 'card', fuelType: 'diesel', amount: 4500, status: 'succeeded', date: '2025-11-01', stripeId: 'pi_test_125' }
];

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentUser, setCurrentUser] = useState(DEMO_USERS[0]);
  const [transactions, setTransactions] = useState(SEED_TRANSACTIONS);
  const [showCashModal, setShowCashModal] = useState(false);
  const [showCardPage, setShowCardPage] = useState(false);
  const [cashForm, setCashForm] = useState({ fuelType: 'petrol', amount: '' });
  const [cardForm, setCardForm] = useState({ fuelType: 'petrol', amount: '', cardNumber: '', expiry: '', cvv: '', name: '' });

  const handleCashSubmit = () => {
    if (!cashForm.amount || parseFloat(cashForm.amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    const newTransaction = {
      id: transactions.length + 1,
      userId: currentUser.id,
      method: 'cash',
      fuelType: cashForm.fuelType,
      amount: parseFloat(cashForm.amount),
      status: 'completed',
      date: new Date().toISOString().split('T')[0]
    };
    setTransactions([...transactions, newTransaction]);
    setShowCashModal(false);
    setCashForm({ fuelType: 'petrol', amount: '' });
    alert('Cash payment recorded successfully!');
  };

  const handleCardSubmit = () => {
    if (!cardForm.amount || parseFloat(cardForm.amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    if (!cardForm.name || !cardForm.cardNumber || !cardForm.expiry || !cardForm.cvv) {
      alert('Please fill all card details');
      return;
    }
    const newTransaction = {
      id: transactions.length + 1,
      userId: currentUser.id,
      method: 'card',
      fuelType: cardForm.fuelType,
      amount: parseFloat(cardForm.amount),
      status: 'succeeded',
      date: new Date().toISOString().split('T')[0],
      stripeId: `pi_test_${Date.now()}`
    };
    setTransactions([...transactions, newTransaction]);
    setShowCardPage(false);
    setCardForm({ fuelType: 'petrol', amount: '', cardNumber: '', expiry: '', cvv: '', name: '' });
    alert('Card payment successful! Check Stripe Dashboard for details.');
  };

  const getChartData = () => {
    const grouped = transactions.reduce((acc, t) => {
      const existing = acc.find(item => item.date === t.date);
      if (existing) {
        existing.amount += t.amount;
      } else {
        acc.push({ date: t.date, amount: t.amount });
      }
      return acc;
    }, []);
    return grouped.sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const calculateRewards = () => {
    const userTransactions = transactions.filter(t => t.userId === currentUser.id);
    const totalSpent = userTransactions.reduce((sum, t) => sum + t.amount, 0);
    const transactionCount = userTransactions.length;
    
    const rewards = [];
    if (totalSpent >= 10000) {
      rewards.push({ type: 'Cashback', description: '2% cashback voucher - ₹' + (totalSpent * 0.02).toFixed(0), icon: '💰' });
    }
    if (transactionCount >= 5) {
      rewards.push({ type: 'Free Service', description: 'Free car wash voucher', icon: '🚗' });
    }
    if (transactionCount >= 10) {
      rewards.push({ type: 'Loyalty Bonus', description: '500 bonus points', icon: '⭐' });
    }
    return rewards;
  };

  const ProfileTab = () => (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Profile</h2>
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
          <input type="text" value={currentUser.firstName} readOnly className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
          <input type="text" value={currentUser.lastName} readOnly className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" value={currentUser.email} readOnly className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input type="tel" value={currentUser.phone} readOnly className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <textarea value={currentUser.address} readOnly rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50" />
        </div>
        <div className="pt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Switch User (Demo)</label>
          <select value={currentUser.id} onChange={(e) => setCurrentUser(DEMO_USERS.find(u => u.id === parseInt(e.target.value)))} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
            {DEMO_USERS.map(user => (
              <option key={user.id} value={user.id}>{user.firstName} {user.lastName}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );

  const HomeTab = () => (
    <div className="p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Welcome, {currentUser.firstName}!</h1>
        <p className="text-gray-600 mt-2">Quick fuel payment</p>
      </div>
      <div className="space-y-4">
        <button onClick={() => setActiveTab('methods')} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition flex items-center justify-center gap-3">
          <Wallet size={24} />
          PAY NOW
        </button>
        <button onClick={() => setActiveTab('pastrecds')} className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-4 px-6 rounded-xl shadow transition flex items-center justify-center gap-3">
          <History size={24} />
          See Past Payments
        </button>
      </div>
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
        <h3 className="font-semibold text-gray-800 mb-2">Quick Stats</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Total Transactions</p>
            <p className="text-2xl font-bold text-blue-600">{transactions.filter(t => t.userId === currentUser.id).length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Spent</p>
            <p className="text-2xl font-bold text-blue-600">₹{transactions.filter(t => t.userId === currentUser.id).reduce((sum, t) => sum + t.amount, 0).toFixed(0)}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const MethodsTab = () => (
    <div className="p-6 space-y-4">
      <button onClick={() => setActiveTab('home')} className="flex items-center gap-2 text-gray-600 mb-4">
        <ChevronLeft size={20} />
        Back
      </button>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Select Payment Method</h2>
      <div className="grid grid-cols-1 gap-4">
        <button onClick={() => setShowCashModal(true)} className="bg-green-600 hover:bg-green-700 text-white font-bold py-6 px-6 rounded-xl shadow-lg transition flex items-center justify-center gap-3">
          <Wallet size={32} />
          <span className="text-xl">Pay with Cash</span>
        </button>
        <button onClick={() => setShowCardPage(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-6 px-6 rounded-xl shadow-lg transition flex items-center justify-center gap-3">
          <CreditCard size={32} />
          <span className="text-xl">Pay with Card</span>
        </button>
      </div>
    </div>
  );

  const CashModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Cash Payment</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fuel Type</label>
            <div className="flex gap-4">
              <label className="flex-1 cursor-pointer">
                <input type="radio" name="fuelType" value="petrol" checked={cashForm.fuelType === 'petrol'} onChange={(e) => setCashForm({ ...cashForm, fuelType: e.target.value })} className="mr-2" />
                Petrol
              </label>
              <label className="flex-1 cursor-pointer">
                <input type="radio" name="fuelType" value="diesel" checked={cashForm.fuelType === 'diesel'} onChange={(e) => setCashForm({ ...cashForm, fuelType: e.target.value })} className="mr-2" />
                Diesel
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₹)</label>
            <input type="number" min="1" step="0.01" value={cashForm.amount} onChange={(e) => setCashForm({ ...cashForm, amount: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" placeholder="Enter amount" />
          </div>
          <div className="flex gap-3 pt-4">
            <button onClick={() => setShowCashModal(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
            <button onClick={handleCashSubmit} className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg">Submit</button>
          </div>
        </div>
      </div>
    </div>
  );

  const CardPaymentPage = () => (
    <div className="p-6 space-y-4">
      <button onClick={() => setShowCardPage(false)} className="flex items-center gap-2 text-gray-600 mb-4">
        <ChevronLeft size={20} />
        Back
      </button>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Card Payment</h2>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fuel Type</label>
            <div className="flex gap-4">
              <label className="flex-1 cursor-pointer">
                <input type="radio" name="cardFuelType" value="petrol" checked={cardForm.fuelType === 'petrol'} onChange={(e) => setCardForm({ ...cardForm, fuelType: e.target.value })} className="mr-2" />
                Petrol
              </label>
              <label className="flex-1 cursor-pointer">
                <input type="radio" name="cardFuelType" value="diesel" checked={cardForm.fuelType === 'diesel'} onChange={(e) => setCardForm({ ...cardForm, fuelType: e.target.value })} className="mr-2" />
                Diesel
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₹)</label>
            <input type="number" min="1" step="0.01" value={cardForm.amount} onChange={(e) => setCardForm({ ...cardForm, amount: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" placeholder="Enter amount" />
          </div>
          <div className="pt-4 border-t">
            <p className="text-sm text-gray-600 mb-4">💳 In production, this would use Stripe Elements for secure card collection</p>
            <div className="space-y-3">
              <input type="text" value={cardForm.name} onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="Cardholder Name" />
              <input type="text" maxLength={19} value={cardForm.cardNumber} onChange={(e) => setCardForm({ ...cardForm, cardNumber: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="Card Number (Test: 4242 4242 4242 4242)" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" maxLength={5} value={cardForm.expiry} onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-lg" placeholder="MM/YY" />
                <input type="text" maxLength={3} value={cardForm.cvv} onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-lg" placeholder="CVV" />
              </div>
            </div>
          </div>
          <button onClick={handleCardSubmit} className="w-full mt-6 px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg">Pay ₹{cardForm.amount || '0'}</button>
        </div>
      </div>
    </div>
  );

  const PastRecdsTab = () => (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Transaction History</h2>
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp size={20} />
          Usage Over Time
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={getChartData()}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fuel</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {transactions.filter(t => t.userId === currentUser.id).reverse().map(t => (
                <tr key={t.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900">{t.date}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded ${t.method === 'card' ? 'bg-indigo-100 text-indigo-800' : 'bg-green-100 text-green-800'}`}>
                      {t.method === 'card' ? <CreditCard size={14} /> : <Wallet size={14} />}
                      {t.method}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 capitalize">{t.fuelType}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">₹{t.amount}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className="inline-flex px-2 py-1 rounded bg-green-100 text-green-800">{t.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const RewardsTab = () => {
    const rewards = calculateRewards();
    return (
      <div className="p-6 space-y-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Rewards</h2>
        {rewards.length > 0 ? (
          <div className="space-y-4">
            {rewards.map((reward, idx) => (
              <div key={idx} className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg shadow p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{reward.icon}</div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-800">{reward.type}</h3>
                    <p className="text-gray-600 mt-1">{reward.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <Gift size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="font-semibold text-gray-800 mb-2">No Rewards Yet</h3>
            <p className="text-gray-600">Make more purchases to unlock rewards!</p>
            <div className="mt-6 space-y-2 text-sm text-gray-600">
              <p>🎯 Spend ₹10,000+ for 2% cashback</p>
              <p>🎯 Make 5 purchases for a free car wash</p>
              <p>🎯 Make 10 purchases for 500 bonus points</p>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-xl font-bold text-gray-800">⛽ FuelPay Station</h1>
        </div>
      </div>
      <div className="max-w-md mx-auto bg-white min-h-[calc(100vh-130px)]">
        {activeTab === 'home' && <HomeTab />}
        {activeTab === 'profile' && <ProfileTab />}
        {activeTab === 'pastrecds' && <PastRecdsTab />}
        {activeTab === 'rewards' && <RewardsTab />}
        {activeTab === 'methods' && <MethodsTab />}
        {showCashModal && <CashModal />}
        {showCardPage && <CardPaymentPage />}
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
        <div className="max-w-md mx-auto flex">
          <button onClick={() => setActiveTab('home')} className={`flex-1 py-3 flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-600'}`}>
            <Wallet size={24} />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button onClick={() => setActiveTab('pastrecds')} className={`flex-1 py-3 flex flex-col items-center gap-1 ${activeTab === 'pastrecds' ? 'text-blue-600' : 'text-gray-600'}`}>
            <History size={24} />
            <span className="text-xs font-medium">PastRecds</span>
          </button>
          <button onClick={() => setActiveTab('rewards')} className={`flex-1 py-3 flex flex-col items-center gap-1 ${activeTab === 'rewards' ? 'text-blue-600' : 'text-gray-600'}`}>
            <Gift size={24} />
            <span className="text-xs font-medium">Rewards</span>
          </button>
          <button onClick={() => setActiveTab('profile')} className={`flex-1 py-3 flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-blue-600' : 'text-gray-600'}`}>
            <User size={24} />
            <span className="text-xs font-medium">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;