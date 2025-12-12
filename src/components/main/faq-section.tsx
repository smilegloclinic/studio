import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection() {
  const faqs = [
    {
      question: "What is ClinicFlow?",
      answer:
        "ClinicFlow is an all-in-one platform designed to help modern clinics streamline their operations. It offers features for appointment scheduling, patient management, billing, EMR, and even AI-powered content generation.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Yes, data security is our top priority. We use industry-standard encryption and role-based access control to ensure that your clinic and patient data is always safe and secure.",
    },
    {
      question: "Can I manage multiple clinic locations?",
      answer:
        "Absolutely. ClinicFlow is built with multi-clinic support from the ground up. You can manage all your locations from a single, unified dashboard.",
    },
    {
      question: "What kind of support do you offer?",
      answer:
        "We offer 24/7 email support and dedicated account managers for our enterprise clients. Our goal is to ensure you get the most out of ClinicFlow.",
    },
  ];

  return (
    <section
      id="faq"
      className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900"
    >
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
              FAQ
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Frequently Asked Questions
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have questions? We've got answers. Here are some of the most
              common questions we get.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
