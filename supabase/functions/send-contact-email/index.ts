import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ContactData {
  name: string;
  phone: string;
  message: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { name, phone, message }: ContactData = await req.json();

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { data, error } = await supabase
      .from('contacts')
      .insert([{ name, phone, message }])
      .select()
      .single();

    if (error) {
      throw error;
    }

    const emailBody = `
Nouveau message de contact - Cri de la rue

Nom: ${name}
Téléphone: ${phone}

Message:
${message}

---
Envoyé le ${new Date().toLocaleString('fr-FR')}
    `.trim();

    console.log('Contact saved:', data);
    console.log('Email to send:', emailBody);

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Votre message a été enregistré avec succès',
        data,
        emailContent: emailBody
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );

  } catch (error) {
    console.error('Error:', error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || 'Une erreur est survenue'
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});
