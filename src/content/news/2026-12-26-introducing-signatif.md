---
title: "Introducing Signatif, a CalConnect standard for verifiable artifacts"
description: "The Sealed Interoperable Graduated Non-repudiable Anchored Trust Infrastructure Framework: the problem it addresses, the model it defines, and how to read the working draft."
date: 2026-12-26
author: CalConnect
---

Signatif is the **Sealed Interoperable Graduated Non-repudiable Anchored Trust Infrastructure Framework** — a standard, developed in CalConnect, for artifacts whose trustworthiness carries legal, economic, or safety consequences. It specifies how signing authority is bounded, how an artifact's trustworthiness is established from evidence rather than reputation, and how trust is granted, sustained and withdrawn over the life of a record. It is a working draft of an international standard, a CalConnect work item that belongs to ISO/TC 154.

This is the project's first news item, and it is meant as a map rather than an announcement. Everything below is drawn from the standard's own pages on this site and from its source repository; the pages go deeper, and the standard itself is the authority.

## Artifacts that must not lie

Regulated industries issue conformity certificates, test results, calibration records and compliance attestations whose trustworthiness carries consequences. These artifacts have to be verifiable by inspectors, customs authorities and trading partners across organizational and jurisdictional boundaries — often years or decades after issuance, by people who never met the issuer.

A pharmaceutical batch release makes the shape of the problem concrete. Before the batch is released, someone must be able to show not only that a signing key was valid, but that the batch came from an authorized manufacturer, was inspected by a certified operator, was manufactured under compliant conditions, and was released at a verifiable time. Four independent claims about reality, and the industry needs them in one verifiable object. No existing infrastructure asserts all of that in one place.

The existing designs each solve the problem they were built for, and the standard's comparison is explicit that this is a difference of design intent, not of implementation quality:

- **Traditional PKI** binds keys to identities, not artifacts to the conditions under which they were produced; the authority a key carries lives in policy documents a verifier must read and interpret.
- **Blockchain attestation** gives immutability without scope enforcement over who may attest what, and without revocation that propagates to artifacts already bound to a revoked state.
- **Code-signing transparency** covers provenance, not multi-dimensional convergence, and knows nothing of scope conditions or graduated labels for a metrology certificate.
- **W3C Verifiable Credentials** are issuer-asserted: one proof, no convergence semantics across independent attestations, no mandatory transparency, no standardized coverage assessment.

None of this is a criticism of PKI. PKI remains the appropriate, mature technology for TLS, for code signing under active policy enforcement, and for identity binding — the standard's pages list web browser interoperability and web PKI trust stores, TLS session authentication, and mature S/MIME ecosystems among the properties only PKI provides. A Signatif deployment can even wrap a verifiable credential as its payload, or reference a PKI certificate for the identity dimension. What Signatif adds is a different question: whether an artifact can carry the real-world conditions of its own production, and prove them offline, a decade later.

## A trust graph over signed artifacts

Signatif does not model trust as a hierarchy over identities. It models a trust graph over signed artifacts: authority flows through signed delegations, and the result is a directed acyclic graph rather than a single mandated hierarchy. Hierarchical, federated, cross-recognized and mesh topologies are all first-class profiles.

Five kinds of thing take part. A **root trust authority** sits at the top of a trust hierarchy; its public key is a trust anchor, distributed in verifiers' trust anchor bundles, and its keys are exercised by threshold quorum, never by a single holder. A **delegated trust authority** receives signing power from another authority through a signed delegation carrying a narrowed authorization scope, and delegation chains may be many levels deep. A **federated trust authority** is a threshold group of independent organizations sharing one aggregate key, so that no single organization controls the authority — cross-organizational recognition happens here, not only at the top. An **end certificate** binds a concrete signing key to the narrowest scope in the chain: a laboratory, an instrument model, an individual instrument. And the **trusted artifact** is the signed object being verified — a certificate, a report, a calibration record or an attestation — the convergence point of the whole model.

One invariant holds the graph together: at every delegation link, the authorization scope narrows monotonically. Widening any scope dimension at any point is a hard verification failure, and it is checkable from the signatures alone, with no external policy documents.

That is the meaning of "anchored". The scope of a trust authority is a first-class signed field — a multi-dimensional boundary of what the authority may sign, carried in every certificate and enforced at every link. The scope can hold dimensions such as activity, instrument class or geography, and conditions: predicates such as a temperature range or an unexpired operator certificate, evaluated at verification time against the artifact's content and context. The site's illustration is a legal-metrology chain five tiers deep, from a threshold root through a national metrology institute and an accredited laboratory down to the instrument model and the individual instrument — where the artifact being attested is the measurement itself, and the scope narrows at every arrow: country, then laboratory accreditation, then instrument class, then the individual device.

## One artifact, many attestations

An artifact is signed over a canonical payload — a deterministic byte serialization — so that every verifier hashes exactly the same bytes. On that payload, independent signers leave co-signatures: one per trust dimension, each backed by its own attestation tree.

The dimensions are the "sealed" in the name. Authority says who is entitled to issue, proven by the delegation chain from a root anchor. Person says which certified human operated or attested. Time says when the artifact was produced, anchored to an independent time source rather than the signer's clock. Location says where, backed by its own attestation tree. Environment says under what conditions — temperature, process state, or whatever else a scheme defines. The set is registry-driven and open: eight dimensions are registered — authority, person, time, location, environment, authorization, identity, oracle — and schemes can register more. Every dimension, built-in or added, is the same thing: a co-signature over the canonical payload, verified by the same pipeline. Registered dimensions are never redefined.

Trustworthiness emerges from convergence: multiple independent attestations of authority, person, time, location and environment meeting on one verifiable record — not from the authority of a single signer. That is the difference between evidence and faith.

Artifacts can carry their delegation chain inline for network-free verification, or transparency-log references that a connected verifier resolves and caches on first encounter. The same artifact can be presented as a compact barcode passport carrying the key fingerprint and validity period for scanning environments.

## Threshold, transparency, anchors

Three further properties are normative rather than optional.

**Threshold signing applies at every level.** A quorum of key holders exercises a root or delegated authority, eliminating single points of cryptographic compromise; federated trust authorities are the same idea spanning organizational boundaries.

**Transparency is a verification requirement, not a courtesy.** Inclusion in a recognized log is required, and multi-log attestation means inclusion in M of K independent logs, so that no single operator controls the record.

**Every verification path terminates at a root anchor** — a public key the verifier has chosen to trust, distributed as a trust anchor bundle. Verification requires no phone-home to any issuer and no proprietary component. A verifier works offline using the anchor bundle, cached revocation lists within their validity or grace period, cached transparency tree heads with inclusion proofs, and embedded or hybrid chains. Offline verification produces the same classification label as online verification, except where freshness-dependent checks cannot be satisfied — making border inspections, factory floors and air-gapped archives first-class environments, not degraded ones.

Trust is also a lifecycle. Authority can be withdrawn: threshold-gated revocation of authority state propagates to every artifact transitively bound to it, across all trust dimensions and all chains, because revocation state is hash-bound into verification. Withdrawal is a first-class operation — the property the name originally encoded.

## Report, label, decision

Signatif splits verification into three separable decisions — what the evidence is, how it grades, and whether it is good enough — so that no party silently bundles them.

The pipeline applies an ordered sequence of checks. Hard failures short-circuit immediately to the rejected label: format validity, signature validity, chain integrity, scope narrowing, scope conditions, revocation status. Soft results do not fail anything — transparency inclusion, the time anchor, cross-domain co-signatures, multi-log attestation — they accumulate as evidence in the coverage report.

For each signature on the artifact, the verifier finds one or more paths through the trust graph to root anchors in its bundle, validating signature and scope narrowing at every link. All valid paths are collected, and their distinct roots feed cross-domain diversity scoring: an artifact co-signed through two independent roots is stronger evidence than two signatures through one.

The pipeline's output is a report of objective facts: hard-check status, transparency inclusion, time-anchor status, verified dimension list and count, independent root count, and multi-log quorum status. It is a deterministic function of the artifact and the verifier's state — two conforming verifiers with the same state produce identical reports, byte for byte.

Then the scheme's classification policy maps the report to a label: a pure function, published in the deployment manifest. The standard does not prescribe labels or thresholds; each scheme defines its own. Finally the verifier maps labels to accept or reject for a given decision context — the verifier's own risk decision, explicit, configurable and auditable. A configurable freshness window governs time attestations, declared in the deployment manifest and evaluated over UTC timestamps with a clock-skew tolerance. Attestations outside the window are rejected; those within a secondary grace period may be accepted at a downgraded label, as the acceptance policy decides. Freshness parameters live in the verifier's policy, never in the artifact.

The site has a live miniature of this pipeline on its home page and its Verification page: break a hard check and watch the pipeline short-circuit, weaken soft coverage and watch the label downgrade, then change the acceptance policy and watch the same report produce a different decision.

## Fourteen requirements classes, fourteen conformance classes

The standard specifies requirements as addressed classes — `/req` identifiers with matching `/conf` conformance classes — so that "conforming implementation" is a testable claim, not an adjective. There are fourteen requirements classes: architecture and trust model; artifact format and signature binding; cryptographic algorithms; threshold signing and federated trust authorities; trust chain and authorization scope governance; revocation and artifact binding; transparency and multi-log attestation; verification pipeline; key lifecycle; delivery and discovery; ceremony records; deployment manifest; governance and mutual recognition; and algorithm agility.

Each class pairs with a conformance class of abstract tests, one per requirement, plus implementation roles — basic and full verifiers, issuing and root authorities, transparency operators, mirrors and device signers — so an implementation claims exactly what it implements. Requirements are stated as testable characteristics, never as products or vendor names.

The registry is machine-readable. Requirements and conformance tests live in structured YAML in the standard's repository, and the clause text, the abstract test suite and the tooling all render from it — one source of truth for document, tests and tooling. Changes go through pull requests; requirement statements stay self-contained and testable, with explanation in guidance.

The standard also carries informative annexes: a PKI comparison, a supply-chain profile, a reference technology stack, cross-technology interoperability, and composition with W3C Verifiable Credentials and the EU Digital Product Passport.

## Schemes own the domain

Signatif is deliberately unfinished: the standard fixes the machinery — chains, scope, verification, transparency — while each scheme defines the domain. A scheme is the organization — a sector consortium, a regulator, an industry body — that instantiates Signatif for its domain. The standard prescribes the requirements classes; the scheme decides every domain-specific value, and mutual recognition between schemes is itself standardized.

A scheme owns its registries: algorithm identifiers by class (classical, composite, post-quantum), format profiles, dimension tags and ceremony types. National and regulatory algorithm choices fit there, not in the standard. A scheme also owns its scope dimensions and live conditions, the set of trust dimensions and their attestation sources, its classification policy and acceptance thresholds, its deployment manifest — tiers, thresholds, logs, migration phase — and its topology and conformance claims.

The path from concept to a conforming deployment runs through six steps: map your hierarchy onto root, delegated and federated authorities and choose a topology profile; define the authorization boundary and its live conditions; populate the registries; choose which aspects of reality become co-signatures; publish the classification and acceptance policies; and declare the manifest, claim the conformance classes, and validate against the abstract test suite.

The site sketches two illustrative profiles in the style of the standard's supply-chain annex — fresh food traceability and electronic components — where every value is a scheme decision, not a standard requirement. It also maps the EU Digital Product Passport concept by concept: a DPP record's structured product data becomes the trusted artifact payload; the QR data carrier becomes a self-contained encoding or a compact reference; the decentralized registry becomes transparency logs with mirrors and gossip; and an economic operator's registration withdrawal propagates to every bound passport artifact. The standard specifies this composition in informative Annex H.

## The name

From Latin *signare* — to mark with a seal, to sign; the root of *sign*, *signature* and *signet*. The premise is in the stem: trustworthiness is established by what is verifiably signed, not by who is trusted.

The name is also a backronym, and each letter names a property the standard makes normative. **S**ealed: independent co-signatures cover the same canonical payload, one per trust dimension. **I**nteroperable: one verification pipeline and one coverage-report format serve many schemes, with scheme rules entering through published registries. **G**raduated: an objective coverage report, a published classification policy, a deliberate acceptance decision. **N**on-repudiable: threshold quorum, ceremony records, publicly auditable transparency logs. **A**nchored: a delegation hierarchy with monotonic scope narrowing, ending at a root anchor — fully offline. **T**rust: the establishment, assessment and withdrawal of confidence. **I**nfrastructure: shared anchors, logs and registries beneath any application. **F**ramework: requirements that independent implementations conform to and domain profiles instantiate.

## Who it is for

Four domains are sketched on the site. In **legal metrology**, a measuring instrument is type-approved, tested by an accredited laboratory and calibrated against traceable standards, and the chain of authority must still hold decades later — Signatif carries that chain inside the certificate, with scope narrowing from the national metrology institute to the laboratory to the instrument class, dimensional attestations for time and environment, and offline verification for inspectors in the field. In **pharmaceuticals**, a batch release must demonstrate an authorized manufacturer, a certified operator, compliant conditions and a verifiable time; Signatif makes each claim a cryptographic dimension with its own attestation. In **food safety**, inspection and provenance records cross organizational and jurisdictional boundaries, and cross-domain co-signatures let independent authorities converge on one record. In **defense procurement**, component provenance must be traceable to authorized sources and revocable when a supplier loses standing — Signatif propagates revocation to every artifact transitively bound to a revoked state.

The regulatory pull is real and named: the EU Digital Product Passport, US DSCSA track-and-trace mandates, and OIML digital certificates all create demand for standardized trust infrastructure that no single vendor's system satisfies.

For implementers, the standard defines requirements and conformance classes, not products. An implementation claims conformance to the classes it satisfies, witnessed by tests; listing on this site is informational and does not imply endorsement, certification or preference. One implementation is listed today: Confium, an open-source framework for multi-stakeholder threshold cryptography that implements the Signatif layer on top of its trust-graph, transparency, threshold-signing and PKI components. It claims the full set of conformance classes, publishes a machine-generated conformance report guarded by CI, and ships an abstract-test-suite witness alongside scheme adoption tooling.

## Status, and how to read it

Signatif is a **working draft (ISO/TC 154)**. That means the document is developed in the open, in the CalConnect/cc-signatif repository: the source is AsciiDoc built with Metanorma, and the rendered HTML, XML, PDF and Word outputs are generated on every push and pull request and published at calconnect.github.io/cc-signatif.

The reading order the site suggests is its own: the [Framework](https://www.signatif.org/framework/) page for the model, [Verification](https://www.signatif.org/verification/) for the pipeline, [Principles](https://www.signatif.org/principles/) for the eight normative properties, [Requirements](https://www.signatif.org/requirements/) for the registry, [Schemes](https://www.signatif.org/schemes/) for what a scheme owns, and [Comparison](https://www.signatif.org/comparison/) for what this design does and does not replace. The [Glossary](https://www.signatif.org/glossary/) carries every defined term from clause 2 of the standard, and [Domains](https://www.signatif.org/domains/) describes where the standard applies.

There are three ways to get involved. Read and clone the standard from its repository; open an issue there for a question or a correction; or participate in the work through CalConnect. The standard is a working draft precisely so that it can be read, challenged and improved in the open — and the measure of its value will be whether conforming implementations can prove, with tests, the claims it makes.
