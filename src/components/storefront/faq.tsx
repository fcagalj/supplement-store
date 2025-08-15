'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function Faq() {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="q1">
        <AccordionTrigger>What is this store?</AccordionTrigger>
        <AccordionContent>
          This is a demo supplements storefront built for an AI trial task. All products and orders
          are dummy.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="q2">
        <AccordionTrigger>Do you store my data?</AccordionTrigger>
        <AccordionContent>
          No backend is connected. Cart and orders exist only in-memory during your session and are
          not persisted.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="q3">
        <AccordionTrigger>How do I place an order?</AccordionTrigger>
        <AccordionContent>
          Add items to your cart and proceed to checkout. The order will appear in the Provider
          Portal for demo purposes.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="q4">
        <AccordionTrigger>Are these prices real?</AccordionTrigger>
        <AccordionContent>
          Prices and availability are placeholders and for demonstration only.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
