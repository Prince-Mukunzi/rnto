import { supabase } from "@/lib/supabaseClient";

export async function POST(request: Request) {
  try {
    // Parse JSON body
    const body = await request.json(); 
    console.log("BODY RECEIVED:", body); // Debug

    const email = body?.email;

    if (!email || typeof email !== "string") {
      return new Response(JSON.stringify({ message: "Email is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Insert into Supabase
    const { error } = await supabase.from("waitlist").insert([{ email }]);

    if (error) {
      console.error("Supabase error:", error);
      return new Response(
        JSON.stringify({ message: "Email already exists or invalid" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ message: "Thanks! You’re on the waitlist." }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Unexpected error:", err);
    return new Response(
      JSON.stringify({ message: "Something went wrong." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
