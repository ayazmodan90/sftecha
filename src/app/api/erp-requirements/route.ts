import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "../../../lib/firebase-admin";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const companyName = String(body.companyName ?? "").trim();
    const contactPerson = String(body.contactPerson ?? "").trim();
    const mobile = String(body.mobile ?? "").trim();
    const email = String(body.email ?? "").trim();

    if (!companyName || !contactPerson || !mobile) {
      return NextResponse.json(
        { success: false, message: "Required fields are missing." },
        { status: 400 }
      );
    }

    if (!/^\d{10}$/.test(mobile)) {
      return NextResponse.json(
        { success: false, message: "Invalid mobile number." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Invalid email address." },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.modules) || body.modules.length === 0) {
      return NextResponse.json(
        { success: false, message: "Select at least one module." },
        { status: 400 }
      );
    }

    const cleanText = (value: unknown) =>
      typeof value === "string" ? value.trim().slice(0, 5000) : "";

    const cleanList = (value: unknown) =>
      Array.isArray(value)
        ? value
            .filter((item): item is string => typeof item === "string")
            .slice(0, 50)
            .map((item) => item.slice(0, 100))
        : [];

    const doc = await adminDb.collection("erp_requirements").add({
      companyName: companyName.slice(0, 200),
      contactPerson: contactPerson.slice(0, 200),
      mobile,
      email,
      address: cleanText(body.address),
      industry: cleanText(body.industry),
      companySize: cleanText(body.companySize),
      employees: cleanText(body.employees),
      branches: cleanText(body.branches),
      currentSoftware: cleanText(body.currentSoftware),
      modules: cleanList(body.modules),
      features: cleanList(body.features),
      launchDate: cleanText(body.launchDate),
      budget: cleanText(body.budget),
      description: cleanText(body.description),
      additionalNotes: cleanText(body.additionalNotes),
      status: "NEW",
      createdAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({
      success: true,
      id: doc.id,
      message: "ERP requirement submitted successfully.",
    });
  } catch (error) {
    console.error("ERP submission error:", error);

    return NextResponse.json(
      { success: false, message: "Submission failed. Please try again." },
      { status: 500 }
    );
  }
}