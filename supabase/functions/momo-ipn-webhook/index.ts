Deno.serve(() =>
  Response.json(
    { error: "not_implemented", message: "MoMo IPN verification is not configured." },
    { status: 501 }
  )
);
