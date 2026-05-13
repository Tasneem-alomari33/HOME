import { useState, useEffect } from "react";

const useWishlist = () => {

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(stored);
  }, []);

  const saveToStorage = (items) => {
    localStorage.setItem("wishlist", JSON.stringify(items));
  };

  const toggleWishlist = (item) => {

    const exists = wishlist.find((i) => i.id === item.id);

    let updated;

    if (exists) {
      updated = wishlist.filter((i) => i.id !== item.id);
    } else {
      updated = [...wishlist, item];
    }

    setWishlist(updated);
    saveToStorage(updated);
  };

  const isInWishlist = (id) => {
    return wishlist.some((i) => i.id === id);
  };

  return {
    wishlist,
    toggleWishlist,
    isInWishlist,
  };
};

export default useWishlist;