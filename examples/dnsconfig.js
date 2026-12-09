// Documentation example only. This local BIND service does not update hosted DNS.
D(
    "example.com",
    REGISTRAR("registrar_none"),
    { no_ns: "true" },
    SERVICE("none"),
    DefaultTTL("1h"),

    A("@", "192.0.2.10"),
    AAAA("@", "2001:db8::10"),
    CNAME("www", "@"),
    A("api", "192.0.2.20", TTL("5m")), // Per-record TTL overrides DefaultTTL.

    // Optional CAA example: replace the CA with one that issues your certificates.
    CAA("@", "issue", "letsencrypt.org"),

    // Optional mail examples: replace the mail host and SPF policy for your provider.
    A("mail", "192.0.2.30"),
    MX("@", 10, "mail.example.com."),
    TXT("@", "v=spf1 mx -all"),
);
