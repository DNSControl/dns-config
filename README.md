# dns-config: DNS Infrastructure for OUR_ORG

This repo stores our DNS Domains and records as "infrastructure as code" for our
organization. The GitHub actions allow full "gitops" updates for our DNS
infrastructure. All updates are done via PR.

## Clone this repo!

Clone this repo as a starting point for your own organization's DNS-as-Code use.

1. Clone this repo. Give it a name appropriate for your organization (`dns-config` is suggested).
2. Update `.github/workflows/pr_preview.yml` and `.github/workflows/pr_push.yml` to use the credentials based on whether you use Method 1, 2 or 3 (see https://github.com/DNSControl/dnscontrol-action/blob/main/README.md)
3. Review the `examples/dnsconfig.js` documentation zone. Its `SERVICE("none")` entry writes to a local BIND zone file rather than hosted DNS, so it is safe to use for learning. Add your own domain to `dnsconfig.js` and select its real registrar and DNS service.

    Alternatively, run [`dnscontrol init`](https://docs.dnscontrol.org/commands/init) (requires [DNSControl installed locally](https://docs.dnscontrol.org/getting-started/getting-started#id-1.-install-the-software)). It asks for your DNS provider and registrar, verifies your credentials, writes `dnsconfig.js` for your own domains including the records that already exist, and adds your credentials to `creds.json`.

    `init` writes your credentials into `creds.json` as plain text, so do not commit that file as is. Store it as a secret (Method 1) or replace each value with a `$VARIABLE` reference like the example `creds.json` does (Method 3).

4. Submit a PR, debug any auth issues.
5. Add other domains. See https://docs.dnscontrol.org/getting-started/getting-started for tips.
6. Update `README.md` to suit your organization. Delete this section.

## Example records

The `examples/dnsconfig.js` zone demonstrates a web host with A, AAAA, and CNAME records,
a one-hour default TTL, and a five-minute override for `api`. `SERVICE("none")`
uses the local BIND zone-file provider configured under the `none` key in
`creds.json`, so this example does not update hosted DNS. It also includes
optional CAA and mail records. Replace the certificate authority, mail host, and
SPF policy with values from your providers before adapting those records for a
real domain.

Validate the configuration locally with:

```bash
dnscontrol check --config examples/dnsconfig.js
```

This checks the configuration without contacting a DNS provider. Use
`dnscontrol preview --config examples/dnsconfig.js --domains example.com` to
review the sample zone-file changes before merging. A preview of the live domain
is available with `dnscontrol preview`; `dnscontrol push` applies live changes.

The example file has its own GitHub Actions check. The live domain remains in
`dnsconfig.js` and continues to use the existing preview and push workflows.

## Updates

To add/change/delete DNS records:

**Step 1: Clone this config to your local workstation**

```bash
gh repo clone DNSControl/dns-config
cd dns-config
```

**Step 2: Make the changes you desire**

```bash
vi dnsconfig.js
```

**Step 3: Create a PR**

```bash
gh pr create --title "chore(www): What I did" --body ""
```

**Step 4: Review and approve**

At this point, the GitHub Actions will kick in, validating your change and
posting a "diff" as a comment. Seeing the "diff" allows you to verify that the
changes that will happen are as you intended. You can make more changes and `git
push` them just like code.

Use your organization's approval process to review and approve the PR.

**Step 5: Merge it!**

On merger, a GitHub Action will run `dnscontrol push` to make the change.

## How to get help

FILL IN.
