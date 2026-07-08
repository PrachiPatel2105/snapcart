import connectDb from "@/lib/db";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// Initialize Stripe only if API key is provided
const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

export async function POST(req:NextRequest) {
    // Return error if Stripe is not configured
    if (!stripe) {
        return NextResponse.json(
            { error: "Stripe is not configured" },
            { status: 503 }
        );
    }

    const sig=req.headers.get("stripe-signature")
    const rawBody=await req.text()
    let event;
    try {
       event=stripe.webhooks.constructEvent(
        rawBody,sig!,process.env.STRIPE_WEBHOOK_SECRET!
       )
    } catch (error) {
        console.error("signature verification failed",error)
        return NextResponse.json(
            { error: "Webhook signature verification failed" },
            { status: 400 }
        );
    }

    if(event?.type==="checkout.session.completed"){
        const session=event.data.object
        await connectDb()
        await Order.findByIdAndUpdate(session?.metadata?.orderId,{
            isPaid:true
        })
    }

    return NextResponse.json({recieved:true},{status:200})

}