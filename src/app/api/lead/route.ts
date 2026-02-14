import { NextRequest, NextResponse } from "next/server";

const GHL_WEBHOOK_URL = process.env.GHL_WEBHOOK_URL;

interface GHLPayload {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  tags: string[];
  custom_fields: {
    service_type: string;
    sub_service: string;
    state: string;
    city: string;
    zip: string;
    source: string;
  };
}

async function sendToGoHighLevel(payload: GHLPayload): Promise<{ success: boolean; error?: string }> {
  if (!GHL_WEBHOOK_URL) {
    console.warn("GHL_WEBHOOK_URL not configured - skipping webhook");
    return { success: true };
  }

  try {
    const response = await fetch(GHL_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "Unknown error");
      console.error("GoHighLevel webhook failed:", { status: response.status, statusText: response.statusText, error: errorText });
      return { success: false, error: `Webhook failed with status ${response.status}` };
    }

    return { success: true };
  } catch (error) {
    console.error("GoHighLevel webhook error:", error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Webhook request failed" 
    };
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      firstName,
      lastName,
      email,
      phone,
      serviceType,
      subService,
      zip,
      consent,
      source,
      state,
      city,
    } = body;

    if (!firstName || !lastName || !email || !phone || !serviceType || !zip) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    if (zip.length !== 5 || !/^\d{5}$/.test(zip)) {
      return NextResponse.json(
        { success: false, error: "Invalid zip code" },
        { status: 400 }
      );
    }

    const lead = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      firstName,
      lastName,
      email,
      phone,
      serviceType,
      subService,
      zip,
      consent: consent ?? true,
      source: source ?? "website",
      createdAt: new Date().toISOString(),
      status: "new",
    };

    const serviceTagMap: Record<string, string> = {
      debt: "Debt Relief",
      home: "Home Services",
      health: "Health",
    };

    const ghlPayload: GHLPayload = {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      tags: [
        "Website Lead",
        serviceTagMap[serviceType] || serviceType,
      ],
      custom_fields: {
        service_type: serviceType,
        sub_service: subService || "",
        state: state || "",
        city: city || "",
        zip: zip,
        source: "Wellness Blueprint Website",
      },
    };

    const webhookResult = await sendToGoHighLevel(ghlPayload);

    if (!webhookResult.success) {
      console.error("GoHighLevel webhook failed but continuing:", webhookResult.error);
    }

    return NextResponse.json({
      success: true,
      message: "Lead submitted successfully",
      leadId: lead.id,
    });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
