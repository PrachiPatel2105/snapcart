import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    environment: process.env.NODE_ENV,
    hasMongoUrl: !!process.env.MONGODB_URL,
    hasAuthSecret: !!process.env.AUTH_SECRET,
    hasGoogleClientId: !!process.env.GOOGLE_CLIENT_ID,
    hasCloudinary: !!process.env.CLOUDINARY_CLOUD_NAME,
    hasRazorpay: !!process.env.RAZORPAY_KEY_ID,
    hasGemini: !!process.env.GEMINI_API_KEY,
    hasEmail: !!process.env.EMAIL,
    socketServer: process.env.NEXT_PUBLIC_SOCKET_SERVER,
    baseUrl: process.env.NEXT_BASE_URL,
  });
}
