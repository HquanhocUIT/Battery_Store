Deno.serve(() =>
  Response.json(
    { error: "not_implemented", message: "MoMo merchant configuration is required." },
    { status: 501 }
  )
);
