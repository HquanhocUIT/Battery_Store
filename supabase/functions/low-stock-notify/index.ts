Deno.serve(() =>
  Response.json(
    { error: "not_implemented", message: "Low-stock notification rules are not configured." },
    { status: 501 }
  )
);
