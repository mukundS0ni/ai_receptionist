import { loadStripe, Stripe } from "@stripe/stripe-js";

interface LineItem {
  price: string;
  quantity: number;
}

interface Data{
    name:string;
    email:string;
    phoneNumber:string;
    startDate:string;
    endDate:string;
    bookingType:string,
}

interface CheckoutOptions {
  lineItems: LineItem[];
  data: Data[];
}

export async function checkout({ lineItems,data }: CheckoutOptions): Promise<void> {
  let stripePromise: Promise<Stripe | null> | null = null;


  const getStripe = (): Promise<Stripe | null> => {
    if (!stripePromise) {
      stripePromise = loadStripe(process.env.NEXT_PUBLIC_API_KEY as string);
    }
    return stripePromise;
  };

  const stripe = await getStripe();
  
  if (stripe) {
    await stripe.redirectToCheckout({
      mode: "payment",
      lineItems,
      successUrl: `${window.location.origin}/booking/confermation?session_id={CHECKOUT_SESSION_ID}&name=${encodeURIComponent(data[0].name)}&email=${encodeURIComponent(data[0].email)}&phoneNumber=${encodeURIComponent(data[0].phoneNumber)}&startDate=${encodeURIComponent(data[0].startDate)}&endDate=${encodeURIComponent(data[0].endDate)}&bookingType=${encodeURIComponent(data[0].bookingType)}`,
      cancelUrl: window.location.origin,
    });
  }
}
