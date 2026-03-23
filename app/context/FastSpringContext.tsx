'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface FastSpringContextType {
  products: any[];
  data: any;
}

const FastSpringContext = createContext<FastSpringContextType | undefined>(undefined);

export const useFastSpring = () => {
  const context = useContext(FastSpringContext);
  if (!context) throw new Error("useFastSpring must be used within a FastSpringProvider");
  return context;
};

export const FastSpringProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<any[]>([]);
  const [data, setData] = useState<any>({});

  useEffect(() => {
    (window as any).fastSpringCallBack = (fsData: any) => {
      console.log("FastSpring Data Received:", fsData);
      setData(fsData);
      if (fsData?.groups) {
        const allItems = fsData.groups.flatMap((group: any) => group.items || []);
        setProducts(allItems);
      }
    };

    const scriptId = "fsc-api";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "text/javascript";
      script.src = "https://sbl.onfastspring.com/sbl/1.0.7/fastspring-builder.min.js";
      script.setAttribute("data-continuous", "true");
      script.dataset.storefront = "aharvey.test.onfastspring.com/embedded-new-demo";
      script.setAttribute("data-data-callback", "fastSpringCallBack");
      document.body.appendChild(script);
    }

    return () => {
      const script = document.getElementById(scriptId);
      if (script) script.remove();
      delete (window as any).fastSpringCallBack;
    };
  }, []);

  return (
    <FastSpringContext.Provider value={{ products, data }}>
      {children}
    </FastSpringContext.Provider>
  );
};