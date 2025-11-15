import { NextRequest, NextResponse } from 'next/server';
import { detectCountryFromIP, getClientIP } from '@/lib/geolocation';
import { sendTelegramMessage, formatFormMessage } from '@/lib/telegram';

interface FormData {
  fullName: string;
  email: string;
  emailBusiness: string;
  pageName: string;
  phoneNumber: string;
  day: string;
  month: string;
  year: string;
  note: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: FormData = await request.json();
    
    // Get client IP and detect country
    const clientIP = getClientIP(request.headers);
    const locationData = await detectCountryFromIP(clientIP);
    
    // Get user agent
    const userAgent = request.headers.get('user-agent') || 'unknown';

    // Format message for Telegram
    const message = formatFormMessage({
      ...body,
      ip: clientIP,
      country: locationData?.country || 'Unknown',
      userAgent: userAgent,
    });

    // Send to Telegram
    const telegramSuccess = await sendTelegramMessage(message);

    if (telegramSuccess) {
      return NextResponse.json({ 
        success: true, 
        message: 'Form submitted successfully' 
      });
    } else {
      return NextResponse.json({ 
        success: false, 
        message: 'Failed to send notification' 
      }, { status: 500 });
    }
  } catch (error) {
    console.error('Error processing form submission:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error' 
    }, { status: 500 });
  }
}

