'use client';

import { useEffect } from "react";
import { useFastSpring } from "./context/FastSpringContext";

export default function CheckoutPage() {
  const { data } = useFastSpring();

  // Helper inside the component
  const fullCountryName = data?.country 
    ? new Intl.DisplayNames(['en'], { type: 'region' }).of(data.country)
    : 'Detecting...';

  useEffect(() => {
    const startCheckoutLogic = () => {
      const fs = (window as any).fastspring;
      if (fs && fs.builder) {
          fs.builder.add('demo-product-1'); 
      } else {
        setTimeout(startCheckoutLogic, 500);
      }
    };
    startCheckoutLogic();
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1 style={{ marginBottom: '24px' }}>FastSpring NextJS Demo</h1>

      <div style={{ 
        background: '#f8f9fa', 
        padding: '20px', 
        borderRadius: '8px', 
        maxWidth: '650px',
        marginBottom: '20px',
        border: '1px solid #dee2e6'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <strong>Country:</strong> <span>{fullCountryName}</span>
          
          <strong>Currency:</strong> <span>{data?.currency || '—'}</span>
          <strong>Tax Rate:</strong> <span>{data?.taxRate || '0%'}</span>
          <strong>Tax Amount:</strong> <span>{data?.tax || '—'}</span>
          
          <hr style={{ gridColumn: 'span 2', margin: '10px 0', border: '0', borderTop: '1px solid #ddd' }} />
          
          <strong style={{ fontSize: '1.1rem' }}>Order Total:</strong> 
          <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#0070f3' }}>
            {data?.total || '—'}
          </span>
        </div>
      </div>

      <div id="fsc-embedded-checkout-container" style={{ maxWidth: '650px', width: '100%', minHeight: '600px', border: '1px solid #eaeaea' }}></div>
    </div>
  );
}