import connectDb from "@/lib/db";
import Order from "@/models/order.model";
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: NextRequest) {
    try {
        await connectDb();
        
        const { 
            razorpay_order_id, 
            razorpay_payment_id, 
            razorpay_signature,
            dbOrderId 
        } = await req.json();

        // Verify signature
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
            .update(body.toString())
            .digest("hex");

        const isAuthentic = expectedSignature === razorpay_signature;

        if (isAuthentic) {
            // Update order as paid
            await Order.findByIdAndUpdate(dbOrderId, {
                isPaid: true,
                razorpayPaymentId: razorpay_payment_id,
                razorpaySignature: razorpay_signature
            });

            return NextResponse.json({
                success: true,
                message: "Payment verified successfully"
            }, { status: 200 });
        } else {
            return NextResponse.json({
                success: false,
                message: "Payment verification failed"
            }, { status: 400 });
        }

    } catch (error) {
        console.error("Payment verification error:", error);
        return NextResponse.json(
            { success: false, message: `Verification error: ${error}` },
            { status: 500 }
        );
    }
}
