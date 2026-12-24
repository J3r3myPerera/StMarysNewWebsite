'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { candlesLitAt, greetingSeen } from '@/lib/christmasSchedule';

// The greeting and its animation library are only downloaded by visitors who will see it
const ChristmasGreeting = dynamic(() => import('./ChristmasGreeting'), { ssr: false });

export default function ChristmasGreetingLoader() {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(candlesLitAt(Date.now()) > 0 && !greetingSeen()), []);
  return show ? <ChristmasGreeting /> : null;
}
