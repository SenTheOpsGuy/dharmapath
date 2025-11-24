import { useState, useEffect } from 'react';

export interface PricingData {
  currency: string;
  symbol: string;
  rate: number;
  country: string;
}

export interface ProductPricing {
  basePrice: number; // Base price in USD
  currentPrice: string;
  originalPrice: string;
  currency: string;
  symbol: string;
}

const exchangeRates: Record<string, { rate: number; symbol: string }> = {
  'USD': { rate: 1, symbol: '$' },
  'INR': { rate: 83.50, symbol: '₹' }, // 1 USD = 83.50 INR
  'EUR': { rate: 0.92, symbol: '€' },
  'GBP': { rate: 0.79, symbol: '£' },
  'CAD': { rate: 1.35, symbol: 'C$' },
  'AUD': { rate: 1.52, symbol: 'A$' },
  'SGD': { rate: 1.34, symbol: 'S$' },
  'AED': { rate: 3.67, symbol: 'د.إ' },
  'JPY': { rate: 150, symbol: '¥' }
};

const countryToCurrency: Record<string, string> = {
  'IN': 'INR', // India
  'US': 'USD', // United States  
  'GB': 'USD', // United Kingdom -> USD for simplicity
  'CA': 'USD', // Canada -> USD
  'AU': 'USD', // Australia -> USD
  'SG': 'USD', // Singapore -> USD
  'AE': 'USD', // UAE -> USD
  'DE': 'USD', // Germany -> USD
  'FR': 'USD', // France -> USD
  'JP': 'USD', // Japan -> USD
  'DEFAULT': 'INR' // Default to INR
};

export function usePricing() {
  const [pricing, setPricing] = useState<PricingData>({
    currency: 'INR',
    symbol: '₹',
    rate: 83.50,
    country: 'IN'
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    detectLocationAndCurrency();
  }, []);

  const detectLocationAndCurrency = async () => {
    try {
      // Try to get location from multiple IP services
      let locationData = null;
      
      // Method 1: ipapi.co (free, reliable)
      try {
        const response = await fetch('https://ipapi.co/json/');
        if (response.ok) {
          locationData = await response.json();
        }
      } catch (error) {
        console.log('ipapi.co failed, trying backup...');
      }

      // Method 2: Backup service
      if (!locationData) {
        try {
          const response = await fetch('https://api.country.is/');
          if (response.ok) {
            locationData = await response.json();
          }
        } catch (error) {
          console.log('Backup IP service failed');
        }
      }

      let currency = 'INR'; // Default to INR
      let country = 'IN';

      if (locationData?.country_code || locationData?.country) {
        country = locationData.country_code || locationData.country;
        currency = countryToCurrency[country] || 'INR';
      }

      const currencyData = exchangeRates[currency] || exchangeRates['INR'];
      
      setPricing({
        currency,
        symbol: currencyData.symbol,
        rate: currencyData.rate,
        country
      });

    } catch (error) {
      console.error('Location detection failed:', error);
      // Default to INR for India
      setPricing({
        currency: 'INR',
        symbol: '₹',
        rate: 83.50,
        country: 'IN'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (usdPrice: number, showOriginal: boolean = false): ProductPricing => {
    const basePrice = usdPrice;
    const convertedPrice = Math.round(basePrice * pricing.rate);
    const originalPrice = showOriginal ? Math.round(basePrice * 1.5 * pricing.rate) : convertedPrice;

    // Format based on currency
    const formatCurrency = (amount: number) => {
      if (pricing.currency === 'INR') {
        // Indian rupee formatting with commas
        return `${pricing.symbol}${amount.toLocaleString('en-IN')}`;
      } else {
        // Other currencies
        return `${pricing.symbol}${amount.toLocaleString()}`;
      }
    };

    return {
      basePrice,
      currentPrice: formatCurrency(convertedPrice),
      originalPrice: formatCurrency(originalPrice),
      currency: pricing.currency,
      symbol: pricing.symbol
    };
  };

  const changeCurrency = (newCurrency: string) => {
    if (exchangeRates[newCurrency]) {
      setPricing({
        ...pricing,
        currency: newCurrency,
        symbol: exchangeRates[newCurrency].symbol,
        rate: exchangeRates[newCurrency].rate
      });
    }
  };

  return {
    pricing,
    isLoading,
    formatPrice,
    changeCurrency,
    availableCurrencies: Object.keys(exchangeRates)
  };
}