---
title: Is Anahita post-quantum ready?
date: 2026-12-05T18:00:00-07:00
summary: Anahita now agrees its keys with X25519MLKEM768, so what is recorded today cannot be read by tomorrow’s quantum computer.
author: Rastin Mehr
image: /images/blog/post-quantum.png
imageAlt: "A line drawing: a post and a server joined by one sealed line; two strands, X25519 and ML-KEM-768, meet in a padlock before it, and what is recorded on the way stays locked."
tags: [PostQuantum, Privacy, Fediverse, Atmosphere, SocialWeb, PQC]
draft: false
---

Every connection over TLS starts by agreeing on a key, and everything after that is encrypted with it. A large enough quantum computer would break the key-exchange methods the web has used until now; none exists yet! But prying eyes and ears on the Internet are recording traffic today and keeping it until they have enough quantum computing power. It is called “harvest now, decrypt later”, and it is why the time to change is before the machine arrives, not after.

On a social network, that traffic is more than public posts. It carries posts meant for followers only, direct messages, sign-in codes and the cookies that keep people signed in.

## What we changed

The answer is a hybrid key exchange, `X25519MLKEM768`. It joins X25519, the elliptic curve the web already trusts, with ML-KEM-768, the post-quantum standard NIST published in 2024. A connection stays safe as long as either one holds.

In Anahita, these connections now agree their keys that way:

1. A browser or an app to the server, through an ingress such as Traefik.
2. One service to another inside the server, where each side also proves who it is with a certificate.
3. The services to the event bus that carries news between them, now RabbitMQ 4.4.
4. The services to Valkey, which keeps sessions and rate limits.
5. An Anahita server to other servers on the Fediverse and the Atmosphere, whenever the other side offers it.

The database is now reached over TLS as well, its certificate checked, and plain text refused. Its key exchange stays classical until the server runs MySQL 26, the first to agree on a post-quantum key; Anahita already offers one.

## What is still to come

Signatures prove who is speaking, rather than keep a secret, so a quantum computer could forge one only once it exists: nothing recorded today is at risk from them. The change has begun all the same. Anahita reads newer HTTP Message Signatures (RFC 9421) from other servers, including ones made with ML-DSA-44, the post-quantum signature standard, and every profile publishes its own ML-DSA-44 key alongside its RSA key. It will sign with that key once other servers read such signatures. Certificates and sign-in tokens remain classical and will change as standards evolve, starting with post-quantum certificates from Let’s Encrypt.

## Nothing to turn on

Anyone running an Anahita server has this from v1.11.0. Nothing needs setting, and nothing breaks: a browser or server that doesn't know the new exchange agrees on a classical key, as before. Upgrading moves the event bus to RabbitMQ 4.4, which starts afresh, and the changelog says how.

The [documentation](/docs/services/post-quantum/) lists every connection, which are post-quantum today and which are not yet, and the one command that shows it for your own server.
