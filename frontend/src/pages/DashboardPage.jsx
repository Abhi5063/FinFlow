import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import CategoryPieChart from '../components/CategoryPieChart';
import ActivityBarChart from '../components/ActivityBarChart';
import LineChart from '../components/LineChart';
import TransactionModal from '../components/TransactionModal';
import useCurrency from '../hooks/useCurrency';
import useTheme from '../hooks/useTheme';
import Spinner from '../components/Spinner';
import EmptyState from '../components/EmptyState';
import { IoWarning } from 'react-icons/io5';
const SummaryCard = ({ title, value, loading }) => {
  const { currency } = useCurrency();
  const formattedValue = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.code,
  }).format(value);

  return (
    <div className={`flex flex-col border-b border-black/5 dark:border-white/5 pb-6`}>
      <h3 className="text-sm font-medium text-[#1C1917]/60 dark:text-[#FDFBF7]/60 uppercase tracking-widest">{title}</h3>
      {loading ? (
        <div className="mt-4 h-10 w-32 bg-black/5 dark:bg-white/5 rounded-sm animate-pulse"></div>
      ) : (
        <p className="mt-4 text-4xl lg:text-5xl font-serif text-[#0F172A] dark:text-[#F8FAFC]">{formattedValue}</p>
      )}
    </div>
  );
};

const DashboardPage = () => {
  const [summaryData, setSummaryData] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
  });
  const [chartData, setChartData] = useState(null);
  const [categoryView, setCategoryView] = useState('expense'); // 'expense' | 'income'
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expenseCategories, setExpenseCategories] = useState([]);
  const [incomeCategories, setIncomeCategories] = useState([]);
  const { currency } = useCurrency();
  const { theme } = useTheme();

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [summaryRes, chartRes, expenseCategoriesRes, // New API call
        incomeCategoriesRes] = await Promise.all([
          api.get('/transactions/summary'),
          api.get('/transactions/charts'),
          api.get('/transactions/categories/expense'),
          api.get('/transactions/categories/income')
        ]);
      console.log(chartRes)
      setSummaryData(summaryRes.data);
      setChartData(chartRes.data);
      setExpenseCategories(expenseCategoriesRes.data);
      setIncomeCategories(incomeCategoriesRes.data);
      setRecentTransactions(summaryRes.data.recentTransactions || []);
    } catch (error) {
      console.error("Failed to fetch dashboard data", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleFormSubmit = async (formData) => {
    if (!formData.name || formData.name.trim() === "") {
      alert("Please enter a name for the transaction");
      return;
    }
    if (!formData.cost || isNaN(formData.cost) || Number(formData.cost) <= 0) {
      alert("Please enter a valid cost greater than 0");
      return;
    }
    if (!formData.category || formData.category.trim() === "") {
      alert("Please select a category");
      return;
    }

    try {
      await api.post("/transactions", formData);
      fetchData();
      handleCloseModal();
    } catch (error) {
      console.error("Failed to save transaction", error);
    }
  };

  const handleNewCategory = (newCategory, isIncome) => {
    if (isIncome) {
      setIncomeCategories(prev => [...prev, newCategory].sort());
    } else {
      setExpenseCategories(prev => [...prev, newCategory].sort());
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl lg:text-5xl font-serif font-medium text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">Overview</h1>
        </div>
        <button
          onClick={handleOpenModal}
          className="pulse-cta text-sm tracking-wide flex items-center gap-2"
        >
          <span>+</span> Add Transaction
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <SummaryCard title="Total Income" value={summaryData.totalIncome} loading={loading} />
        <SummaryCard title="Total Expense" value={summaryData.totalExpenses} loading={loading} />
        <SummaryCard title="Current Balance" value={summaryData.balance} loading={loading} />
      </div>

      <div className="my-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="flex flex-col">
          <div className="flex items-end justify-between mb-8 border-b border-black/5 dark:border-white/5 pb-4">
            <h2 className="text-2xl font-serif font-medium text-[#0F172A] dark:text-[#F8FAFC]">
              {categoryView === 'expense' ? 'Expenses by Category' : 'Income by Category'}
            </h2>
            <div className="inline-flex gap-2" role="group" aria-label="Toggle category view">
              <button
                type="button"
                className={`px-3 py-1 text-xs uppercase tracking-wider font-medium transition-colors ${categoryView === 'expense' ? 'text-[#0D9488] dark:text-[#14B8A6] border-b-2 border-[#0D9488] dark:border-[#14B8A6]' : 'text-[#1C1917]/50 dark:text-[#FDFBF7]/50 border-b-2 border-transparent'}`}
                onClick={() => setCategoryView('expense')}
              >
                Expense
              </button>
              <button
                type="button"
                className={`px-3 py-1 text-xs uppercase tracking-wider font-medium transition-colors ${categoryView === 'income' ? 'text-[#0D9488] dark:text-[#14B8A6] border-b-2 border-[#0D9488] dark:border-[#14B8A6]' : 'text-[#1C1917]/50 dark:text-[#FDFBF7]/50 border-b-2 border-transparent'}`}
                onClick={() => setCategoryView('income')}
              >
                Income
              </button>
            </div>
          </div>
          {loading ? (
            <Spinner />
          ) : categoryView === 'expense' ? (
            chartData?.expensesByCategory?.length > 0 ? (
              <CategoryPieChart data={chartData.expensesByCategory} theme={theme} label={"Expenses by Category"} />
            ) : (
              <EmptyState message="No expense data to display." icon={<IoWarning className="w-6 h-6 text-yellow-500" />} />
            )
          ) : (
            chartData?.incomeByCategory?.length > 0 ? (
              <CategoryPieChart data={chartData.incomeByCategory} theme={theme} label={"Income by Category"} />
            ) : (
              <EmptyState message="No income data to display." icon={<IoWarning className="w-6 h-6 text-yellow-500" />} />
            )
          )}
        </div>
        <div className="flex flex-col">
          <h2 className="text-2xl font-serif font-medium text-[#0F172A] dark:text-[#F8FAFC] mb-8 border-b border-black/5 dark:border-white/5 pb-4">Recent Activity</h2>
          <div className="relative h-80">
            {loading ? <Spinner /> : (chartData?.expensesOverTime.length > 0 || chartData?.incomeOverTime.length > 0) ? (
              <ActivityBarChart
                expensesData={chartData.expensesOverTime}
                incomeData={chartData.incomeOverTime}
                theme={theme}
              />
            ) : (
              <EmptyState message="No recent activity to display." />
            )}
          </div>

          <div className="mt-12">
            <h3 className="text-sm font-medium uppercase tracking-widest text-[#1C1917]/60 dark:text-[#FDFBF7]/60 border-b border-black/5 dark:border-white/5 pb-3 mb-4">Recent Transactions</h3>
            {loading ? <p className="text-[#1C1917]/60 dark:text-[#FDFBF7]/60 mt-2 text-sm">Loading transactions...</p> : recentTransactions.length > 0 ? (
              <ul className="mt-2 space-y-4">
                {recentTransactions.map(tx => (
                  <li key={tx._id} className="flex justify-between items-center group">
                    <div>
                      <p className="font-serif text-lg text-[#0F172A] dark:text-[#F8FAFC] group-hover:pl-2 transition-all">{tx.name}</p>
                      <p className="text-xs text-[#1C1917]/60 dark:text-[#FDFBF7]/60 uppercase tracking-wider mt-1">{new Date(tx.addedOn).toLocaleDateString()}</p>
                    </div>
                    <p className={`font-medium ${tx.isIncome ? 'text-[#10B981] dark:text-[#34D399]' : 'text-[#1C1917]/80 dark:text-[#FDFBF7]/80'}`}>
                      {tx.isIncome ? '+' : '-'}{new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.code }).format(tx.cost)}
                    </p>
                  </li>
                ))}
              </ul>
            ) : <p className="text-[#1C1917]/60 dark:text-[#FDFBF7]/60 mt-2 text-sm">No recent transactions.</p>}
          </div>
        </div>
        <div className="flex flex-col h-[500px]">
          <h2 className="text-2xl font-serif font-medium text-[#0F172A] dark:text-[#F8FAFC] mb-8 border-b border-black/5 dark:border-white/5 pb-4">Income Vs Time</h2>
          {loading ? <Spinner /> : chartData?.incomeOverTime.length > 0 ? (
            <LineChart label={"Income"} data={chartData.incomeOverTime} theme={theme} />
          ) : (
            <EmptyState message="No expense data to display." icon={<IoWarning 
                className="w-6 h-6 text-yellow-300 dark:text-yellow-400" 
                style={{ stroke: 'black', strokeWidth: 15 }} 
              />} />
          )}
        </div>
        <div className="flex flex-col h-[500px]">
          <h2 className="text-2xl font-serif font-medium text-[#0F172A] dark:text-[#F8FAFC] mb-8 border-b border-black/5 dark:border-white/5 pb-4">Expense Vs Time</h2>
          {loading ? <Spinner /> : chartData?.expensesOverTime.length > 0 ? (
            <LineChart label={"Expenses"} data={chartData.expensesOverTime} theme={theme} />
          ) : (
            <EmptyState message="No expense data to display." icon={<IoWarning 
                className="w-6 h-6 text-yellow-300 dark:text-yellow-400" 
                style={{ stroke: 'black', strokeWidth: 15 }} 
              />} />
          )}
        </div>
      </div>

      <TransactionModal isOpen={isModalOpen} onClose={handleCloseModal} onSubmit={handleFormSubmit} expenseCategories={expenseCategories}
        incomeCategories={incomeCategories} onNewCategory={handleNewCategory} currentBalance={summaryData.balance} />
    </>
  );
};

export default DashboardPage;
