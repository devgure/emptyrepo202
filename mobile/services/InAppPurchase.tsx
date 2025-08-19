import React, { useEffect } from 'react';
import Purchases from 'react-native-revenuecat';

export default function InAppPurchase() {
  useEffect(() => {
    initRevenueCat();
  }, []);

  const initRevenueCat = async () => {
    await Purchases.configure('goog_your_api_key_here'); // Android
    // await Purchases.configure('appl_your_key'); // iOS

    const offerings = await Purchases.getOfferings();
    if (offerings.current) {
      console.log("Current package:", offerings.current.availablePackages[0]);
    }
  };

  const purchasePro = async () => {
    try {
      const packageToPurchase = (await Purchases.getOfferings()).current?.availablePackages[0];
      if (packageToPurchase) {
        const { customerInfo } = await Purchases.purchasePackage(packageToPurchase);
        console.log("Purchased:", customerInfo);
      }
    } catch (e) {
      console.log("Purchase failed", e);
    }
  };

  return null;
}
