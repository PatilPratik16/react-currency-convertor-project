import React, { useEffect, useState } from "react";

const App = () => {
  const [amount, setAmount] = useState(0);
  const [countries, setCountries] = useState([]);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [result, setResult] = useState(null);
  const [rate, setRate] = useState(null);

  const fetchCountries = async () => {
    const response = await fetch(
      "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json"
    );
    let countriesData = await response.json();
    countriesData = Object.keys(countriesData);
    setCountries(countriesData);
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchConversionRate = async (fromCurrency, toCurrency, amount) => {
    const response = await fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurrency}.json`
    );
    const data = await response.json();
    const finalConversation = amount * data[fromCurrency][toCurrency];
    setResult(finalConversation);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    fetchConversionRate(from, to, amount);
  };

  return (
    <div className="min-h-screen w-full font-mono bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">
      <form
        onSubmit={onSubmit}
        className="bg-white w-full relative max-w-md p-8 rounded-2xl shadow-xl border border-gray-100"
      >
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          🌍 Currency Converter
        </h1>


        <div className="space-y-4">
          <div className="flex flex-col">
            <label className="font-semibold mb-1 text-gray-700">Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
              className="outline-none border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="font-semibold mb-1 block text-gray-700">
                From
              </label>
              <select
                className="border border-gray-300 outline-none px-3 py-2 rounded-lg font-semibold cursor-pointer focus:ring-2 focus:ring-blue-400 w-full"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              >
                {countries.map((country) => (
                  <option value={country} key={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="font-semibold mb-1 block text-gray-700">
                To
              </label>
              <select
                className="border border-gray-300 outline-none px-3 py-2 rounded-lg font-semibold cursor-pointer focus:ring-2 focus:ring-blue-400 w-full"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              >
                {countries.map((country) => (
                  <option value={country} key={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 text-white font-bold py-2 rounded-lg hover:bg-blue-500 transition-all"
        >
          Convert
        </button>

     
        {result && (
          <div className="mt-5 bg-blue-50 border border-blue-200 p-4 rounded-xl text-center">
            <h2 className="text-xl font-semibold text-blue-700">
              {amount} {from} ={" "}
              <span className="font-bold text-blue-900">
                {result.toFixed(2)}
              </span>{" "}
              {to}
            </h2>
          </div>
        )}
      <h5 className="text-center mt-5 font-semibold">Pratik Patil</h5>
      </form>
    </div>
  );
};

export default App;
