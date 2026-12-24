'use client';

import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { READ_ONLY_EVENT, READ_ONLY_MESSAGE } from '@/core/demo/config';

export function DemoToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = () => {
      setVisible(true);
      clearTimeout(timer);
      timer = setTimeout(() => setVisible(false), 4000);
    };
    window.addEventListener(READ_ONLY_EVENT, show);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(READ_ONLY_EVENT, show);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="fixed left-1/2 top-4 z-[100] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-900 shadow-xl"
    >
      <Lock className="h-4 w-4 shrink-0 text-amber-600" />
      {READ_ONLY_MESSAGE}
    </div>
  );
}
